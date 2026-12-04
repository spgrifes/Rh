#!/bin/bash
# Corrige imagens que estouram a tela do celular no blog (max-width 100%)
set -e
cd /var/www/blog
mkdir -p wp-content/mu-plugins
cat > wp-content/mu-plugins/spg-responsivo.php <<'PHP'
<?php
/* Plugin Name: SPG Responsivo - imagens e blocos nunca passam da largura da tela */
add_action('wp_head', function () {
  echo '<style id="spg-responsivo">.entry-content img,.entry-content figure,.entry-content video,.entry-content iframe,.wp-block-image img{max-width:100%!important;height:auto!important}.entry-content figure{margin-left:0;margin-right:0}.entry-content{overflow-wrap:anywhere}html,body{overflow-x:hidden}</style>';
}, 99);
PHP
wp --allow-root cache flush 2>/dev/null || true
curl -s https://blog.spgrifes.com.br/sp-grifes-bras-fachada-nova-como-chegar-loja/ | grep -c spg-responsivo
