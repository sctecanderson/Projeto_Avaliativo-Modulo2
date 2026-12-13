import os, re
src=open('gerar.py').read().split("cenas={}")[0]
exec(src)

def cena(corpo):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="900" height="900">
<circle cx="300" cy="320" r="270" fill="#fff" opacity=".16"/>{corpo}</svg>'''

def escudo(x,y,esc=1):
    return f'<g transform="translate({x},{y}) scale({esc})"><path d="M0 -44 L38 -30 L38 4 Q38 34 0 52 Q-38 34 -38 4 L-38 -30Z" fill="#fff" stroke="{VERDE}" stroke-width="6"/><path d="M-16 4 L-4 16 L18 -10" stroke="{VERDE}" stroke-width="9" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>'

b={}
# movimento do bairro: vizinhos olhando o celular com pino
p1,_,(hx,hy)=pessoa(190,520,1.05,pele="#E8B58E",cabelo="#3B2417",estilo="coque",camisa="#fff",calca="#23405E",braco_e=100,braco_d=-35,saia=True)
p2,_,_=pessoa(400,520,1.05,pele="#8D5A3C",cabelo="#1E1410",estilo="cacheado",camisa=AMA,calca="#2B3A55",braco_e=150,braco_d=60)
b["banner-movimento"]=cena(sombra(190,525,60)+sombra(400,525,60)+p1+p2+celular(hx+4,hy-24,10,"#CFE6D2")+pino(300,190,1.5)+
    f'<path d="M262 90 L250 60 M300 80 L300 44 M338 90 L350 60" stroke="{AMA}" stroke-width="9" stroke-linecap="round"/>')
# voltou pra casa: pessoa abraçando o cachorro
p,_,_=pessoa(235,520,1.15,pele="#E8B58E",cabelo="#6B3E1E",estilo="longo",camisa=VERDE,calca="#23405E",braco_e=70,braco_d=110)
bracos=(f'<line x1="196" y1="322" x2="228" y2="378" stroke="{VERDE}" stroke-width="18" stroke-linecap="round"/><circle cx="228" cy="378" r="10" fill="#E8B58E"/>'
        f'<line x1="274" y1="322" x2="300" y2="396" stroke="{VERDE}" stroke-width="18" stroke-linecap="round"/><circle cx="300" cy="396" r="10" fill="#E8B58E"/>')
b["banner-voltou"]=cena(sombra(300,528,130)+p+cao(335,436,1.7)+bracos+
    coracao(130,180,1.5)+coracao(420,130,1.1,"#fff",.95)+coracao(500,240,.9,AMA,.95)+coracao(170,90,.7,"#fff",.8))
# dica de segurança: troca em local público
p1,_,(rx1,ry1)=pessoa(185,520,1.05,pele="#C98E67",cabelo="#2B1A12",estilo="longo",camisa=VERM,calca="#23405E",braco_e=90,braco_d=-15)
p2,_,(rx2,ry2)=pessoa(415,520,1.05,pele="#E8B58E",cabelo="#3B2417",estilo="curto",camisa="#fff",calca="#2B3A55",braco_e=195,braco_d=80)
b["banner-dica"]=cena(sombra(185,525,60)+sombra(415,525,60)+p1+p2+carteira(300,355,0,1.1)+escudo(300,190,1.7))
# publicar: tirando foto do item
p,_,(hx,hy)=pessoa(215,520,1.1,pele="#8D5A3C",cabelo="#1E1410",estilo="cacheado",camisa=AMA,calca="#2B3A55",braco_e=100,braco_d=-25)
b["banner-publicar"]=cena(sombra(215,525,60)+p+
    f'<rect x="330" y="440" width="190" height="22" rx="8" fill="#6B4A2B"/><rect x="345" y="462" width="14" height="60" fill="#4F351D"/><rect x="490" y="462" width="14" height="60" fill="#4F351D"/>'+
    chave(380,415,0,1.3)+carteira(470,420,-8,1.1)+celular(hx+8,hy-26,-8,"#fff")+
    f'<path d="M300 300 L330 330 M290 270 L335 270 M300 240 L330 210" stroke="#fff" stroke-width="8" stroke-linecap="round"/>'+
    f'<g transform="translate(470,250)"><circle r="42" fill="{AMA}"/><path d="M-18 0 H18 M0 -18 V18" stroke="{ESC}" stroke-width="10" stroke-linecap="round"/></g>')
os.makedirs("svg2",exist_ok=True); os.makedirs("png2",exist_ok=True)
for n,s in b.items(): open(f"svg2/{n}.svg","w").write(s)
