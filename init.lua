--[[
    Zyra Development — Standalone UI Library Header (@zyra_nui/init.lua)
    Include '@zyra_nui/init.lua' in your resource's fxmanifest.lua under shared_scripts or client_scripts.
]]

ZyraUI = ZyraUI or {}
ZyraNUI = ZyraUI

--- Opens a Rental-style Liquid Glass Menu with tabs, search, and item cards
--- @param data table Menu configuration { title, badge, categories, items, requiredMembership, onSelect }
function ZyraUI.openMenu(data)
    if not data then return end
    exports['zyra_nui']:OpenMenu(data)
end

--- Opens a Ticket / Membership / Product Store with Liquid Glass styling
--- @param data table Store configuration { title, badge, memberships, requiredMembership }
function ZyraUI.openTicketStore(data)
    if not data then return end
    exports['zyra_nui']:OpenTicketStore(data)
end

--- Closes any active Zyra NUI menu
function ZyraUI.closeMenu()
    exports['zyra_nui']:CloseMenu()
end

--- Displays a Liquid Glass TextUI toast notification
--- @param text string Text message
--- @param options table Options { icon, position }
function ZyraUI.showTextUI(text, options)
    exports['zyra_nui']:ShowTextUI(text, options or {})
end

--- Hides the TextUI toast
function ZyraUI.hideTextUI()
    exports['zyra_nui']:HideTextUI()
end

--- Displays a 3D Screen Projection Hint [E] over world coordinates
--- @param coords vector3 World coordinates
--- @param text string Action label
--- @param showKey boolean Show [E] key
--- @param maxDist number Distance threshold
function ZyraUI.show3DHint(coords, text, showKey, maxDist)
    return exports['zyra_nui']:Show3DHint(coords, text, showKey, maxDist)
end

--- Hides the 3D Screen Projection Hint
function ZyraUI.hide3DHint()
    exports['zyra_nui']:Hide3DHint()
end
