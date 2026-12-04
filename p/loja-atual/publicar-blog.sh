#!/bin/bash
# Publica o post da fachada nova no blog (WordPress) usando WP-CLI
set -e
cd /var/www/blog
B=https://spgrifes.github.io/Rh/p/loja-atual
WP="wp --allow-root"
imp(){ $WP media import "$B/$1" --alt="$2" --porcelain | xargs -I{} $WP post meta get {} _wp_attached_file >/dev/null; }
url(){ ID=$($WP media import "$B/$1" --alt="$2" --porcelain); $WP post list --post_type=attachment --post__in=$ID --field=guid; }
F=$(url fachada-loja-sp-grifes-bras-l1202-esquina-ripado-preto.jpg "Fachada nova da loja SP Grifes no Brás, Piso 1, Corredor D, Loja 1202")
C=$(url corredor-d-circuito-de-compras-bras-loja-sp-grifes-l1202-l1217.jpg "Corredor D do Circuito de Compras no Brás, loja SP Grifes")
P=$(url parede-camisa-social-manga-curta-masculina-atacado-bras.jpg "Parede de camisa social manga curta masculina no atacado, SP Grifes")
S=$(url camisa-social-masculina-atacado-sao-paulo-sp-grifes.jpg "Camisa social masculina no atacado, SP Grifes São Paulo")
M=$(url camisas-sociais-atacado-feira-da-madrugada-bras-sp-grifes.jpg "Camisas sociais no atacado na Feira da Madrugada, Brás")
cat > /tmp/post.html <<HTML
<!-- wp:paragraph -->
<p><strong>A fachada mudou. A loja é a mesma que você já conhece, só que agora ela é impossível de passar batido.</strong> Ripado preto, letreiro grande e a esquina mais fácil do Corredor D.</p>
<!-- /wp:paragraph -->
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="$F" alt="Fachada nova da loja SP Grifes no Brás, Piso 1, Corredor D, Loja 1202"/></figure>
<!-- /wp:image -->
<!-- wp:heading -->
<h2 class="wp-block-heading">Como chegar sem se perder</h2>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Rua Monsenhor Andrade, 987, Brás, São Paulo/SP, dentro do Circuito de Compras (Feira da Madrugada).</p>
<!-- /wp:paragraph -->
<!-- wp:paragraph -->
<p><strong>Piso 1, Corredor D, Loja 1202.</strong> Suba pela rampa rolante que fica em cima do Banco do Brasil, siga pelo Corredor D e procure a fachada preta.</p>
<!-- /wp:paragraph -->
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="$C" alt="Corredor D do Circuito de Compras no Brás, loja SP Grifes"/></figure>
<!-- /wp:image -->
<!-- wp:heading -->
<h2 class="wp-block-heading">Por dentro da loja em 2026</h2>
<!-- /wp:heading -->
<!-- wp:paragraph -->
<p>Camisa social, polo, camiseta e bermuda arrumadas por tipo, para você escolher rápido e levar a grade completa. Atacado de verdade, no ritmo de quem compra no Brás.</p>
<!-- /wp:paragraph -->
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="$P" alt="Parede de camisa social manga curta masculina no atacado, SP Grifes"/></figure>
<!-- /wp:image -->
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="$S" alt="Camisa social masculina no atacado, SP Grifes São Paulo"/></figure>
<!-- /wp:image -->
<!-- wp:image {"sizeSlug":"large"} -->
<figure class="wp-block-image size-large"><img src="$M" alt="Camisas sociais no atacado na Feira da Madrugada, Brás"/></figure>
<!-- /wp:image -->
<!-- wp:paragraph -->
<p>Horário: segunda a sábado, a partir das 7h. Domingos de dezembro de 2026, das 8h às 14h. Veja o <a href="https://spgrifes.github.io/Rh/p/loja-atual/">guia da loja atual</a>, entre no <a href="https://sndflw.com/i/spgrifes-gruposoficial">grupo de ofertas</a>, conheça o <a href="https://www.spgrifes.com.br">site</a> e siga o <a href="https://www.instagram.com/fabioleiite/">@fabioleiite</a>.</p>
<!-- /wp:paragraph -->
<!-- wp:buttons -->
<div class="wp-block-buttons"><!-- wp:button {"backgroundColor":"vivid-red","textColor":"white"} -->
<div class="wp-block-button"><a class="wp-block-button__link has-white-color has-vivid-red-background-color has-text-color has-background wp-element-button" href="https://www.spgrifes.com.br">Ver na loja online</a></div>
<!-- /wp:button --></div>
<!-- /wp:buttons -->
<!-- wp:paragraph -->
<p><em>Atenção: a SP Grifes não pede Pix adiantado nem negocia fora dos canais oficiais. Desconfie de perfis que prometem preço especial por mensagem.</em></p>
<!-- /wp:paragraph -->
HTML
ID=$($WP post create /tmp/post.html --post_type=post --post_status=publish --post_title="SP Grifes no Brás: a loja com a fachada nova (Piso 1, Corredor D, L1202)" --post_name=sp-grifes-bras-fachada-nova-como-chegar-loja --post_excerpt="A fachada da SP Grifes mudou. Veja como chegar na loja 1202, Piso 1, Corredor D, no Circuito de Compras do Brás." --porcelain)
FID=$($WP post list --post_type=attachment --name=fachada-loja-sp-grifes-bras-l1202-esquina-ripado-preto --field=ID | head -1)
[ -n "$FID" ] && $WP post meta update $ID _thumbnail_id $FID
$WP post get $ID --field=url
