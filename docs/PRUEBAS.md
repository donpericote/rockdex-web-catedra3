# Evidencia de pruebas

Pruebas manuales automatizadas con Playwright sobre `npm run build` + `npm start`.

| Prueba | Resultado |
|---|---|
| Build de produccion sin errores (12 rutas) | OK |
| Landing carga, botones de tienda muestran aviso simulado | OK |
| `/privacidad`, `/terminos`, `/desregistro`, `/soporte` responden 200 con titulo propio | OK |
| Desregistro: sin datos muestra 2 errores; con correo y confirmacion muestra mensaje simulado | OK |
| Soporte: formulario vacio muestra 4 errores de validacion | OK |
| `/admin` tiene meta `noindex, nofollow` | OK |
| CRUD: 30 rocas iniciales, 8 filas por pagina, 4 paginas | OK |
| Busqueda "gran" devuelve 1 resultado | OK |
| Filtro Metamorfica devuelve 10 resultados | OK |
| Crear roca: total pasa de 30 a 31 | OK |
| Eliminar roca: total vuelve a 30 | OK |
| Dashboard: KPI y grafico de dona reflejan el total del catalogo | OK |
| Menu movil visible solo en pantallas pequenas | OK |
| Sin errores en consola del navegador | OK |
