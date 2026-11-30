/* Official Store distribution only. The HTML link also works without JavaScript. */
(function(){
 'use strict';
 var cfg=window.MEDITE_SITE_CONFIG&&window.MEDITE_SITE_CONFIG.download;
 var link=document.getElementById('medite-download-button');
 if(!link||!cfg||cfg.canal!=='microsoft-store'||cfg.url!=='https://apps.microsoft.com/detail/9PMD1NM1LTP3')return;
 link.href=cfg.url;
})();
