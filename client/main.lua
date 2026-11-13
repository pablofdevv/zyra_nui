local activeHintCoords = nil
local activeHintText = nil
local activeHintShowKey = true
local activeHintMaxDist = 6.0
local hintThreadRunning = false

local function startHintThread()
    if hintThreadRunning then return end
    hintThreadRunning = true
    CreateThread(function()
        local lastVisible = false
        while activeHintCoords do
            local sleep = 500
            local playerPed = PlayerPedId()
            local myCoords = GetEntityCoords(playerPed)
            local dist = #(myCoords - activeHintCoords)

            if dist <= activeHintMaxDist then
                sleep = 0
                local onScreen, screenX, screenY = GetScreenCoordFromWorldCoord(activeHintCoords.x, activeHintCoords.y, activeHintCoords.z)
                if onScreen then
                    lastVisible = true
                    SendNUIMessage({
                        action = "update3DHint",
                        visible = true,
                        x = screenX,
                        y = screenY,
                        showKey = activeHintShowKey and (dist <= (activeHintMaxDist * 0.8)),
                        showText = true,
                        title = activeHintText or "INTERACTUAR"
                    })
                else
                    if lastVisible then
                        lastVisible = false
                        SendNUIMessage({ action = "update3DHint", visible = false })
                    end
                end
            else
                if lastVisible then
                    lastVisible = false
                    SendNUIMessage({ action = "update3DHint", visible = false })
                end
            end
            Wait(sleep)
        end
        SendNUIMessage({ action = "update3DHint", visible = false })
        hintThreadRunning = false
    end)
end

function OpenMenu(data)
    if not data then return end
    SetNuiFocus(true, true)
    SendNUIMessage({
        action = "open",
        title = data.title or "MENÚ ZYRA",
        badge = data.badge or "ZYRA DEVELOPMENT",
        categories = data.categories or nil,
        memberships = data.items or data.memberships or {},
        requiredMembership = data.requiredMembership or nil,
    })
end

function OpenTicketStore(data)
    if not data then return end
    SetNuiFocus(true, true)
    SendNUIMessage({
        action = "openTicketStore",
        title = data.title or "PASE DE GIMNASIO",
        badge = data.badge or data.gymName or "ZYRA GYM",
        memberships = data.memberships or {},
        requiredMembership = data.requiredMembership or nil,
    })
end

function CloseMenu()
    SetNuiFocus(false, false)
    SendNUIMessage({ action = "closeMenu" })
    SendNUIMessage({ action = "closeTicketStore" })
    SendNUIMessage({ action = "update3DHint", visible = false })
end

function ShowTextUI(text, options)
    options = options or {}
    SendNUIMessage({
        action = "showTextUI",
        text = text or "",
        icon = options.icon or "fa-solid fa-circle-info",
        position = options.position or "right-center"
    })
end

function HideTextUI()
    SendNUIMessage({ action = "hideTextUI" })
end

function Show3DHint(coords, text, showKey, maxDist)
    if not coords then
        Hide3DHint()
        return false
    end
    activeHintCoords = coords
    activeHintText = text or "INTERACTUAR"
    activeHintShowKey = showKey ~= false
    activeHintMaxDist = maxDist or 6.0

    startHintThread()

    local dist = #(GetEntityCoords(PlayerPedId()) - coords)
    return dist <= activeHintMaxDist
end

function Hide3DHint()
    activeHintCoords = nil
    SendNUIMessage({ action = "update3DHint", visible = false })
end

RegisterNUICallback('action', function(data, cb)
    if data.action == "closeMenu" or data.action == "closeTicketStore" then
        SetNuiFocus(false, false)
        SendNUIMessage({ action = "closeMenu" })
        SendNUIMessage({ action = "closeTicketStore" })
    elseif data.action == "buyMembership" then
        SetNuiFocus(false, false)
        SendNUIMessage({ action = "closeTicketStore" })
        TriggerServerEvent('zyra_gym:sv:acceptMembership', nil, data.membershipName, tonumber(data.days), tonumber(data.price))
        TriggerEvent('zyra_nui:onItemSelect', data)
    elseif data.action == "selectItem" then
        SetNuiFocus(false, false)
        SendNUIMessage({ action = "closeMenu" })
        TriggerEvent('zyra_nui:onItemSelect', data)
    end
    if cb then cb('ok') end
end)

exports('OpenMenu', OpenMenu)
exports('OpenTicketStore', OpenTicketStore)
exports('CloseMenu', CloseMenu)
exports('ShowTextUI', ShowTextUI)
exports('HideTextUI', HideTextUI)
exports('Show3DHint', Show3DHint)
exports('Hide3DHint', Hide3DHint)
