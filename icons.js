/* Agent Cards icon registry — custom SVG icons, zero emoji UI (UMD). */
(function(root,factory){if(typeof module!=="undefined"&&module.exports)module.exports=factory();else root.AgentIcons=factory();})(typeof self!=="undefined"?self:this,function(){
"use strict";var F=' fill="currentColor" stroke="none"';
var ICONS={
robot:'<rect x="4.5" y="8.5" width="15" height="11" rx="2.6"/><path d="M12 8.5V5"/><circle cx="12" cy="3.8" r="1.2"/><circle cx="9" cy="13.2" r="1.05"'+F+'/><circle cx="15" cy="13.2" r="1.05"'+F+'/><path d="m9.6 16.8 1.7 1.7 3.1-3.4"/><path d="M2.8 13v3.4M21.2 13v3.4"/>',
idBadge:'<rect x="3" y="5" width="18" height="14" rx="2.4"/><circle cx="8.4" cy="10.6" r="1.9"/><path d="M5.4 16.8c.6-1.5 1.6-2.2 2.9-2.2s2.3.7 2.9 2.2"/><path d="M14.6 9.4h3.8M14.6 12.6h3.8"/><path d="m14.8 16 1.2 1.2 2.2-2.4"/>',
wallet:'<path d="M4 7.5A2.5 2.5 0 0 1 6.5 5h12A1.5 1.5 0 0 1 20 6.5v1"/><path d="M4 7.5V18a2 2 0 0 0 2 2h13a1.5 1.5 0 0 0 1.5-1.5v-8A1.5 1.5 0 0 0 19 9H6.5A2.5 2.5 0 0 1 4 6.5Z"/><circle cx="16.8" cy="14.2" r="1.15"'+F+'/>',
user:'<circle cx="12" cy="8" r="3.8"/><path d="M4.5 20.5c1.2-3.6 4-5.4 7.5-5.4s6.3 1.8 7.5 5.4"/>',
wand:'<path d="m5 19 9.5-9.5"/><path d="M15 3.5l.9 2.6 2.6.9-2.6.9L15 10.5l-.9-2.6-2.6-.9 2.6-.9Z"/><path d="M19.5 11.5l.6 1.7 1.7.6-1.7.6-.6 1.7-.6-1.7-1.7-.6 1.7-.6Z"/><path d="M6.5 3.5v.01M3.5 8.5v.01" stroke-width="2.4"/>',
sparkles:'<path d="M11 3.5l1.7 5 5 1.7-5 1.7L11 17l-1.7-5.1-5-1.7 5-1.7Z"/><path d="M18.5 15.5l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8Z"/>',
download:'<path d="M12 3.5V15M7.5 10.5 12 15l4.5-4.5"/><path d="M4 17v2.5A1.5 1.5 0 0 0 5.5 21h13A1.5 1.5 0 0 0 20 19.5V17"/>',
copy:'<rect x="8.5" y="8.5" width="11" height="12" rx="2"/><path d="M15.5 8.5v-3A1.5 1.5 0 0 0 14 4H6A1.5 1.5 0 0 0 4.5 5.5v10A1.5 1.5 0 0 0 6 17h2.5"/>',
share:'<circle cx="6" cy="12" r="2.6"/><circle cx="17.5" cy="5.5" r="2.6"/><circle cx="17.5" cy="18.5" r="2.6"/><path d="m8.3 10.8 6.9-4M8.3 13.2l6.9 4"/>',
check:'<path d="m4.5 12.5 5 5L19.5 6.5"/>',
checkCircle:'<circle cx="12" cy="12" r="9"/><path d="m8 12.5 2.8 2.8L16.4 9.5"/>',
alert:'<path d="M12 3.5 2.8 20h18.4Z"/><path d="M12 9.5v5M12 17.4h.01" stroke-width="2.3"/>',
info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.6h.01" stroke-width="2.3"/>',
flame:'<path d="M12 3c.6 3.2-.8 4.9-2.2 6.4C8.5 10.8 7.5 12.2 7.5 14a4.8 4.8 0 0 0 9.6 0c0-1.7-.8-3-1.7-4.2-.5 1-1.2 1.7-2.1 2.1.5-3-.2-6.2-1.3-8.9Z"/><path d="M12 21a2.6 2.6 0 0 1-2.6-2.6c0-1.5 1.3-2.4 2.6-3.9 1.3 1.5 2.6 2.4 2.6 3.9A2.6 2.6 0 0 1 12 21Z"/>',
trophy:'<path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 5.5H4.5a2.5 2.5 0 0 0 2.6 4.4M17 5.5h2.5a2.5 2.5 0 0 1-2.6 4.4"/><path d="M12 14v3M8.5 20.5h7M10 17h4l.6 3.5H9.4Z"/>',
calendarCheck:'<rect x="3.5" y="5" width="17" height="16" rx="2.4"/><path d="M3.5 10h17M8 3v4M16 3v4"/><path d="m9 15.5 2.2 2.2 4-4.2"/>',
image:'<rect x="3" y="4.5" width="18" height="15" rx="2.4"/><circle cx="8.6" cy="9.6" r="1.7"/><path d="m4.5 17.5 4.8-4.8 3.4 3.4 2.5-2.5 4.3 3.9"/>',
chain:'<path d="M10.5 13.5a4 4 0 0 0 5.7 0l3-3a4.24 4.24 0 1 0-6-6l-1.5 1.5"/><path d="M13.5 10.5a4 4 0 0 0-5.7 0l-3 3a4.24 4.24 0 1 0 6 6l1.5-1.5"/>',
shield:'<path d="M12 3 5 5.4v5.4c0 4.6 2.9 8.2 7 10.2 4.1-2 7-5.6 7-10.2V5.4Z"/><path d="m8.8 11.8 2.3 2.3 4.2-4.6"/>',
external:'<path d="M13.5 4.5h6v6M19.5 4.5 11 13"/><path d="M19 14v5.5A1.5 1.5 0 0 1 17.5 21h-13A1.5 1.5 0 0 1 3 19.5v-13A1.5 1.5 0 0 1 4.5 5H10"/>',
refresh:'<path d="M20 12a8 8 0 1 1-2.3-5.7"/><path d="M20.5 3.5v4h-4"/>',
arrow:'<path d="M4 12h15M14 6l6 6-6 6"/>',
star:'<path d="m12 3.5 2.6 5.3 5.9.9-4.3 4.1 1 5.8-5.2-2.7-5.2 2.7 1-5.8L3.5 9.7l5.9-.9Z"/>'
};
function icon(name,size){return '<svg class="ic" width="'+(size||20)+'" height="'+(size||20)+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(ICONS[name]||ICONS.robot)+'</svg>';}
function hydrate(scope){(scope||document).querySelectorAll('[data-icon]').forEach(function(el){el.innerHTML=icon(el.getAttribute('data-icon'),Number(el.getAttribute('data-icon-size'))||20);});}
return{ICONS:ICONS,icon:icon,hydrate:hydrate};
});
