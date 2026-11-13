fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'Zyra Development'
description 'Zyra NUI — Standalone Liquid Glass UI, TextUI & 3D Hint System'
version '1.0.0'

ui_page 'html/index.html'

files {
    'html/*.*',
    'html/**/*.*'
}

client_scripts {
    'client/main.lua'
}

exports {
    'OpenMenu',
    'OpenTicketStore',
    'CloseMenu',
    'ShowTextUI',
    'HideTextUI',
    'Show3DHint',
    'Hide3DHint'
}
