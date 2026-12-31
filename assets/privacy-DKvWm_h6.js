var e=`<p>Versión, vigencia y actualización del 23 de octubre de 2026 para WiFiSentinel 0.1 / compilación 5.3. Mantenimiento y soporte de AILife Lab. Texto escrito íntegramente por CODEX.</p>
<h3>1. Ajustes y diagnósticos locales</h3>
<p>Los ajustes, eventos, instantáneas y estado de recuperación se guardan en <code>~/Library/Application Support/WiFiSentinel/</code>. Los nombres de red pueden aparecer en texto claro. Los diagnósticos pueden incluir puertas de enlace, interfaces, resúmenes de direcciones, permisos, fallos, recuentos y horas. Los resúmenes y hashes pueden deducirse o correlacionarse y no garantizan anonimato.</p>
<p>La app no sube automáticamente registros al responsable ni lee contraseñas wifi, claves privadas o coordenadas.</p>
<h3>2. Solicitudes de red</h3>
<p>Las pruebas predeterminadas envían solicitudes limitadas a</p>
<ul>
<li><code>https://www.apple.com/library/test/success.html</code></li>
<li><code>https://www.cloudflare.com/cdn-cgi/trace</code></li>
</ul>
<p>Puedes elegir otros destinos. Los servicios, intermediarios y proveedores de VPN pueden observar direcciones de origen, tiempos y características de conexión. La supervisión usa la red. Cada servicio externo conserva los datos de las solicitudes según su propia política. Consulta las de <a href="https://www.apple.com/legal/privacy/">Apple</a> y <a href="https://www.cloudflare.com/privacypolicy/">Cloudflare</a>. Las pruebas locales también se comunican con los dispositivos examinados.</p>
<h3>3. Permisos y controles</h3>
<p>Leer el nombre wifi puede requerir ubicación para consultar la red. La app no recoge coordenadas. Puedes denegar o revocar el permiso en Ajustes de macOS, lo que puede limitar la verificación. No instala servicios privilegiados en segundo plano. La firma y certificación no conceden permisos automáticamente.</p>
<p>La recuperación automática se desactiva al iniciar y solo se activa con confirmación para esa sesión. Puede reiniciar el wifi e interrumpir conexiones. Puedes supervisar sin recuperación o cerrar normalmente para detener las pruebas.</p>
<h3>4. Conservación, exportación y eliminación</h3>
<p>Los ajustes y diagnósticos locales sirven para comprobar, diagnosticar y decidir la recuperación. El registro de anomalías es limitado. Desinstalar no borra automáticamente la carpeta de datos. Cierra normalmente y confirma que no haya recuperaciones pendientes antes de copiar o borrar la carpeta. Borrarla elimina también ajustes y registros de pausas.</p>
<p>El destinatario recibe el archivo de diagnóstico que envías. Quita SSID, direcciones, usuarios, nombres de equipos y rutas privadas. No publiques ajustes completos ni instantáneas originales en incidencias públicas. Gestiona aparte copias de seguridad, exportaciones y copias de terceros.</p>
<h3>5. Soporte y cambios</h3>
<p>Visitar GitHub o esta web y enviar correo comparte datos normales de solicitud con el servicio correspondiente. Usamos tu dirección y la información voluntaria enviada a <a href="mailto:sherardchina@gmail.com">sherardchina@gmail.com</a> para responder. Puedes pedir que eliminemos la correspondencia bajo nuestro control salvo registros legalmente obligatorios.</p>
<p>La utilidad no solicita activamente edad ni datos infantiles. Actualizaremos el aviso si cambia el tratamiento, con notificación y autorización cuando proceda. No se garantiza seguridad absoluta en ninguna red ni ante ningún destinatario.</p>`;export{e as default};