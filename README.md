# zyra_nui

Biblioteca de interfaz para FiveM (`zyra_nui`, versión 1.0.0, autor "Zyra Development"). Según el manifiesto, la descripción es "Zyra NUI — Standalone Liquid Glass UI, TextUI & 3D Hint System". Ofrece menús por categorías, tienda de pases o membresías, TextUI y un indicador 3D sobre coordenadas del mundo.

## Características

- Menú con pestañas y tarjetas por categoría (`OpenMenu`).
- Tienda de tickets, pases o membresías (`OpenTicketStore`).
- TextUI flotante tipo notificación (`ShowTextUI` / `HideTextUI`).
- Indicador 3D [E] proyectado sobre coordenadas del mundo, con distancia máxima (`Show3DHint` / `Hide3DHint`).

## Dependencias

No declara dependencias en `fxmanifest.lua`. La interfaz carga recursos externos desde Internet:

- jQuery 3.6.0 desde `ajax.googleapis.com`.
- Font Awesome 6.4.0 desde `cdnjs.cloudflare.com`.

Los clientes necesitan acceso a esas direcciones para ver la interfaz completa.

## Requisitos

- Servidor FiveM con `fx_version 'cerulean'`, `game 'gta5'` y `lua54 'yes'`.
- Conexión a Internet en el cliente para cargar jQuery y Font Awesome.

## Instalación

1. Copia la carpeta `zyra_nui` en tu directorio de recursos.
2. Añade a `server.cfg`:

```
ensure zyra_nui
```

3. En cada recurso que lo use, añade la cabecera de la biblioteca a su `fxmanifest.lua`:

```lua
shared_scripts {
    '@zyra_nui/init.lua',
}
```

El uso de `@zyra_nui/init.lua` no se ha probado, y `init.lua` no aparece en el `fxmanifest.lua` de `zyra_nui` (ver Estado). Alternativamente, se pueden llamar los exports directamente.

La instalación no se ha probado en un servidor FiveM.

## Configuración

No tiene archivo de configuración. Cada llamada recibe sus opciones como argumento.

## Uso

Con `init.lua` cargado, la API está en el objeto global `ZyraUI` (alias `ZyraNUI`):

```lua
ZyraUI.showTextUI("Presiona [E] para comprar tu entrada", { icon = "fa-solid fa-ticket", position = "right-center" })
ZyraUI.hideTextUI()

ZyraUI.show3DHint(vector3(-1203.47, -1564.67, 4.02), "COMPRAR PASE", true, 6.0)
ZyraUI.hide3DHint()

ZyraUI.openTicketStore({
    title = "PASE DE GIMNASIO",
    badge = "GIMNASIO PLAZA",
    memberships = {
        { days = 1, price = 1000, name = "Pase Diario", brand = "Acceso 24h" },
    },
    requiredMembership = "plaza_gym"
})

ZyraUI.openMenu({
    title = "ALQUILER DE VEHÍCULOS",
    badge = "ZYRA DEVELOPMENT",
    categories = {
        { label = "Motos", items = { { name = "Sanchez", brand = "Maibatsu", price = 500, days = 1, icon = "fa-solid fa-motorcycle" } } }
    }
})

ZyraUI.closeMenu()
```

Las mismas funciones están disponibles como exports de `zyra_nui`: `OpenMenu`, `OpenTicketStore`, `CloseMenu`, `ShowTextUI`, `HideTextUI`, `Show3DHint` y `Hide3DHint`. Ejemplo: `exports['zyra_nui']:ShowTextUI(texto, opciones)`.

`OpenMenu`, `OpenTicketStore` y `CloseMenu` activan el foco del ratón (`SetNuiFocus`). La interfaz lo libera al cerrar con la acción `closeMenu` o `closeTicketStore`.

## Estructura

```
zyra_nui/
├── fxmanifest.lua
├── init.lua                   Cabecera ZyraUI para otros recursos (no listada en el manifiesto)
├── client/main.lua            Exports, foco NUI y envío de mensajes a la interfaz
├── html/index.html            Página NUI
├── html/app.js                Lógica de la interfaz
├── html/style.css             Estilos
└── README.md
```

## Estado

- `init.lua` no aparece en `files` ni en `shared_scripts` del `fxmanifest.lua` de `zyra_nui`. No se ha verificado si `@zyra_nui/init.lua` funciona sin listarlo.
- El autor del manifiesto es "Zyra Development"; el resto de recursos de la carpeta indican "Zyra Store". Confirmar cuál es el correcto.
- La interfaz depende de jQuery y Font Awesome cargados desde CDN. Sin conexión a esas direcciones, la interfaz no se mostrará correctamente.
- No verificado: ejecución en FiveM y comportamiento de los exports en un servidor real.

## Licencia

El propietario (Zyra Store) todavía no ha definido la licencia de este recurso.
