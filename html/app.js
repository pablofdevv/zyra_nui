let currentStoreData = null;
let categoryData = [];
let categoriesEnabled = true;
let searchTimeout = null;

function getParentResource() {
    return (typeof GetParentResourceName === 'function') ? GetParentResourceName() : 'zyra_nui';
}

function getElements() {
    return {
        $interactContainer: $("#asccochi-interact-container"),
        $keyEl: $("#asccochi-key-el"),
        $textEl: $("#asccochi-text-el"),
        $mainContainer: $("#zyra-main-container"),
        $headerTitle: $("#zyra-header-title"),
        $headerSub: $("#zyra-header-sub"),
        $badgeText: $("#zyra-badge-text"),
        $tabsHolder: $("#zyra-tabs-holder"),
        $cardsHolder: $("#zyra-cards-holder"),
        $searchInput: $("#zyra-search"),
        $textuiContainer: $("#zyra-textui-container"),
        $textuiIcon: $("#zyra-textui-icon-el"),
        $textuiText: $("#zyra-textui-text-el")
    };
}

window.addEventListener('message', function(event) {
    let data = event.data;
    let els = getElements();

    // 1. 3D Interaction Hint
    if (data.action === "update3DHint") {
        if (data.visible) {
            els.$interactContainer.css({
                top: (data.y * 100) + "%",
                left: (data.x * 100) + "%"
            }).show();

            if (data.title) {
                $(".asccochi-interact-title").text(data.title);
            }
            els.$keyEl.toggle(!!data.showKey);
            els.$textEl.toggle(!!data.showText);
        } else {
            els.$interactContainer.hide();
        }
    }

    // 2. Open Ticket Store or General Rental-Style Liquid Glass Menu
    if (data.action === "openTicketStore" || data.action === "open") {
        currentStoreData = data;
        els.$interactContainer.hide();

        let title = data.title || data.gymName || "MENÚ ZYRA";
        let badge = data.badge || data.gymName || "ZYRA DEVELOPMENT";
        els.$headerTitle.text(title.toUpperCase());
        els.$badgeText.text(badge.toUpperCase());
        els.$searchInput.val('');

        let memberships = data.memberships || data.items || [];
        if (data.categories && data.categories.length > 0) {
            categoryData = data.categories;
            categoriesEnabled = true;
            els.$tabsHolder.show();
            buildTabs();
        } else {
            categoryData = [{
                label: "OPCIONES Y PASES",
                items: memberships
            }];
            categoriesEnabled = false;
            els.$tabsHolder.hide();
            createCards(memberships, "", data.requiredMembership);
        }

        els.$mainContainer.show();
        requestAnimationFrame(() => {
            els.$mainContainer.addClass("active");
        });
    }

    // 3. Close Menu / Store
    if (data.action === "closeMenu" || data.action === "closeTicketStore") {
        closePanel();
    }

    // 4. TextUI Toasts
    if (data.action === "showTextUI") {
        els.$textuiText.text(data.text || "");
        if (data.icon) {
            els.$textuiIcon.attr("class", data.icon);
        }
        els.$textuiContainer.fadeIn(150);
    }
    if (data.action === "hideTextUI") {
        els.$textuiContainer.fadeOut(150);
    }
});

function buildTabs() {
    let els = getElements();
    let html = categoryData.map((cat, idx) => `
        <div class="asccochi-tab ${idx === 0 ? 'active' : ''}" data-id="${idx}">
            <span>${(cat.label || '').toUpperCase()}</span>
        </div>
    `).join('');

    els.$tabsHolder.html(html);
    renderList(0, "");
}

function renderList(idx, query = "") {
    if (!categoryData[idx]) return;
    let items = categoryData[idx].items || categoryData[idx].vehicles || [];
    createCards(items, query, currentStoreData ? currentStoreData.requiredMembership : null);
}

function createCards(items, query, requiredMembership) {
    let els = getElements();
    let cleanQuery = (query || "").trim().toLowerCase();

    let html = items.filter(item => {
        if (!cleanQuery) return true;
        let daysStr = item.days ? (item.days + " días") : "";
        let nameMatch = (item.name || "").toLowerCase().includes(cleanQuery);
        let brandMatch = (item.brand || "").toLowerCase().includes(cleanQuery);
        let daysMatch = daysStr.toLowerCase().includes(cleanQuery);
        return nameMatch || brandMatch || daysMatch;
    }).map(item => {
        let daysText = item.days ? (item.days === 1 ? "1 DÍA" : (item.days + " DÍAS")) : "";
        let name = item.name || ("PASE DE " + daysText);
        let brand = item.brand || "ACCESO ILIMITADO";
        let price = item.price || 0;
        let iconClass = item.icon || "fa-solid fa-ticket";

        return `
            <div class="asccochi-card">
                <div class="asccochi-left-info">
                    <div class="asccochi-img-container">
                        <i class="${iconClass}"></i>
                    </div>
                    <div class="asccochi-meta">
                        <span class="asccochi-name">${name}</span>
                        <span class="asccochi-brand">${brand}</span>
                    </div>
                </div>
                <div class="asccochi-right-action">
                    <div class="asccochi-price-tag">
                        <span class="asccochi-currency">$</span>
                        <span class="asccochi-amount">${price.toLocaleString()}</span>
                    </div>
                    <button class="asccochi-btn ticket-buy-btn" data-days="${item.days || 1}" data-price="${price}" data-membership="${requiredMembership || item.membershipName || ''}">
                        SELECCIONAR
                    </button>
                </div>
            </div>
        `;
    }).join('');

    if (!html) {
        html = `<div style="grid-column: span 2; color: rgba(255,255,255,0.5); text-align: center; padding: 40px;">NO SE ENCONTRARON RESULTADOS</div>`;
    }

    els.$cardsHolder.html(html);
}

$(document).on('click', '.asccochi-tab', function() {
    let els = getElements();
    $('.asccochi-tab').removeClass('active');
    $(this).addClass('active');
    renderList($(this).data('id'), els.$searchInput.val());
});

$(document).on('input', '#zyra-search', function() {
    clearTimeout(searchTimeout);
    let val = $(this).val();
    searchTimeout = setTimeout(() => {
        if (categoriesEnabled) {
            let activeId = $('.asccochi-tab.active').data('id') || 0;
            renderList(activeId, val);
        } else {
            let items = (categoryData[0] && categoryData[0].items) ? categoryData[0].items : [];
            createCards(items, val, currentStoreData ? currentStoreData.requiredMembership : null);
        }
    }, 100);
});

$(document).on('click', '.ticket-buy-btn', function() {
    let days = $(this).data('days');
    let price = $(this).data('price');
    let membershipName = $(this).data('membership');

    $.post(`https://${getParentResource()}/action`, JSON.stringify({
        action: "buyMembership",
        days: days,
        price: price,
        membershipName: membershipName
    }));
    closePanel();
});

function closePanel() {
    let els = getElements();
    els.$mainContainer.removeClass("active");
    setTimeout(() => {
        els.$mainContainer.hide();
        $.post(`https://${getParentResource()}/action`, JSON.stringify({ action: "closeMenu" }));
        $.post(`https://${getParentResource()}/action`, JSON.stringify({ action: "closeTicketStore" }));
    }, 280);
}

document.onkeydown = function(data) {
    if (data.which === 27) closePanel();
};
