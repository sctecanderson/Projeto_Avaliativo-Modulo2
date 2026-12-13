import math, subprocess, sys
VERDE="#006C30"; ESC="#004818"; AMA="#FCE400"; VERM="#C0000C"; CREME="#F7F9F3"; TXT="#14231A"

def arm(x,y,ang,comp,cor,pele,esp=15):
    a=math.radians(ang); ex=x+comp*math.cos(a); ey=y+comp*math.sin(a)
    return (f'<line x1="{x}" y1="{y}" x2="{ex:.1f}" y2="{ey:.1f}" stroke="{cor}" stroke-width="{esp}" stroke-linecap="round"/>'
            f'<circle cx="{ex:.1f}" cy="{ey:.1f}" r="8.5" fill="{pele}"/>'), (ex,ey)

def pessoa(x,y,esc=1,pele="#E8B58E",cabelo="#3B2417",estilo="curto",camisa=VERDE,calca="#23405E",
           braco_e=100,braco_d=80,triste=False,feliz=True,saia=False):
    # (x,y) = pés. altura ~ 250
    g=[f'<g transform="translate({x},{y}) scale({esc}) translate(0,-250)">']
    # pernas
    if saia:
        g.append(f'<path d="M-30 130 L30 130 L40 205 L-40 205 Z" fill="{calca}"/>')
        g.append(f'<rect x="-22" y="200" width="14" height="42" rx="6" fill="{pele}"/><rect x="8" y="200" width="14" height="42" rx="6" fill="{pele}"/>')
    else:
        g.append(f'<rect x="-27" y="125" width="24" height="115" rx="11" fill="{calca}"/><rect x="3" y="125" width="24" height="115" rx="11" fill="{calca}"/>')
    g.append(f'<ellipse cx="-18" cy="244" rx="20" ry="8" fill="{TXT}"/><ellipse cx="18" cy="244" rx="20" ry="8" fill="{TXT}"/>')
    # braço de trás (esq do espectador) e frente
    bl,(lx,ly)=arm(-34,78,braco_e,64,camisa,pele)
    br,(rx,ry)=arm(34,78,braco_d,64,camisa,pele)
    g.append(bl)
    # tronco
    g.append(f'<rect x="-40" y="62" width="80" height="85" rx="26" fill="{camisa}"/>')
    g.append(br)
    # pescoço + cabeça
    g.append(f'<rect x="-9" y="46" width="18" height="22" rx="8" fill="{pele}"/>')
    g.append(f'<circle cx="0" cy="30" r="32" fill="{pele}"/>')
    # cabelo
    if estilo=="curto":
        g.append(f'<path d="M-34 24 Q-30 -8 0 -8 Q32 -8 34 24 Q18 6 -6 8 Q-24 10 -34 24Z" fill="{cabelo}"/>')
    elif estilo=="longo":
        g.append(f'<path d="M-36 34 Q-40 -10 0 -10 Q40 -10 36 34 L38 80 Q30 84 28 70 L26 30 Q8 10 -26 30 L-28 70 Q-34 84 -38 80Z" fill="{cabelo}"/>')
    elif estilo=="coque":
        g.append(f'<circle cx="0" cy="-10" r="14" fill="{cabelo}"/><path d="M-34 26 Q-30 -8 0 -8 Q32 -8 34 26 Q18 4 -6 8 Q-24 10 -34 26Z" fill="{cabelo}"/>')
    elif estilo=="careca":
        g.append(f'<path d="M-30 14 Q0 -14 30 14 Q0 0 -30 14Z" fill="{cabelo}" opacity=".6"/>')
    elif estilo=="cacheado":
        for cx,cy in [(-26,10),(-14,-2),(0,-6),(14,-2),(26,10),(-30,26),(30,26)]:
            g.append(f'<circle cx="{cx}" cy="{cy}" r="13" fill="{cabelo}"/>')
        g.append(f'<circle cx="0" cy="30" r="32" fill="{pele}"/>')
        g.append(f'<path d="M-30 14 Q0 -4 30 14 Q0 4 -30 14Z" fill="{cabelo}"/>')
    # rosto
    g.append(f'<circle cx="-11" cy="30" r="3.6" fill="{TXT}"/><circle cx="11" cy="30" r="3.6" fill="{TXT}"/>')
    if triste:
        g.append(f'<path d="M-9 48 Q0 40 9 48" stroke="{TXT}" stroke-width="3" fill="none" stroke-linecap="round"/>')
        g.append(f'<path d="M-18 20 L-6 24 M18 20 L6 24" stroke="{TXT}" stroke-width="3" stroke-linecap="round"/>')
    else:
        g.append(f'<path d="M-10 42 Q0 54 10 42" stroke="{TXT}" stroke-width="3.2" fill="none" stroke-linecap="round"/>')
        g.append(f'<circle cx="-20" cy="40" r="5" fill="#FF8A7A" opacity=".45"/><circle cx="20" cy="40" r="5" fill="#FF8A7A" opacity=".45"/>')
    g.append('</g>')
    return "".join(g),(x+ (lx*esc), y-250*esc+ly*esc),(x+rx*esc, y-250*esc+ry*esc)

def fundo(extra=""):
    return f'''<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="900" height="900">
<defs><clipPath id="c"><circle cx="300" cy="300" r="290"/></clipPath></defs>
<circle cx="300" cy="300" r="292" fill="{CREME}"/>
<g clip-path="url(#c)">
<circle cx="480" cy="120" r="58" fill="{AMA}" opacity=".9"/>
<path d="M0 420 Q150 360 300 410 T600 400 L600 600 L0 600Z" fill="#CFE6D2"/>
<g opacity=".95">
 <rect x="40" y="330" width="90" height="90" rx="6" fill="#fff"/><path d="M30 334 L85 290 L140 334Z" fill="{VERM}"/><rect x="72" y="368" width="26" height="52" fill="{ESC}"/>
 <rect x="150" y="350" width="70" height="70" rx="6" fill="#fff"/><path d="M142 354 L185 316 L228 354Z" fill="{ESC}"/><rect x="170" y="372" width="22" height="22" fill="{AMA}"/>
 <rect x="440" y="340" width="100" height="80" rx="6" fill="#fff"/><path d="M430 344 L490 300 L550 344Z" fill="{VERDE}"/><rect x="478" y="376" width="26" height="44" fill="{ESC}"/>
 <circle cx="395" cy="360" r="26" fill="#2F9E56"/><rect x="391" y="372" width="8" height="48" fill="#6B4A2B"/>
</g>
<path d="M0 470 Q300 430 600 470 L600 600 L0 600Z" fill="#9FD0A8"/>
{extra}
</g>
</svg>'''

def balao(x,y,t,cor=VERM,r=26):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{cor}"/><text x="{x}" y="{y+r*0.38}" font-family="Arial" font-weight="800" font-size="{r*1.2}" fill="#fff" text-anchor="middle">{t}</text>'

def pino(x,y,esc=1,cor=VERM):
    return f'<g transform="translate({x},{y}) scale({esc})"><path d="M0 0 C-28 -34 -34 -44 -34 -58 A34 34 0 1 1 34 -58 C34 -44 28 -34 0 0Z" fill="{cor}"/><circle cx="0" cy="-58" r="13" fill="#fff"/></g>'

def carteira(x,y,rot=0,esc=1):
    return f'<g transform="translate({x},{y}) rotate({rot}) scale({esc})"><rect x="-30" y="-20" width="60" height="40" rx="8" fill="#6B4A2B"/><rect x="-30" y="-8" width="60" height="6" fill="#4F351D"/><circle cx="18" cy="8" r="5" fill="{AMA}"/></g>'

def chave(x,y,rot=0,esc=1):
    return f'<g transform="translate({x},{y}) rotate({rot}) scale({esc})"><circle cx="0" cy="0" r="13" fill="none" stroke="{AMA}" stroke-width="6"/><rect x="12" y="-3" width="34" height="6" rx="3" fill="{AMA}"/><rect x="34" y="2" width="5" height="12" fill="{AMA}"/><rect x="24" y="2" width="5" height="9" fill="{AMA}"/></g>'

def celular(x,y,rot=0,tela="#fff"):
    return f'<g transform="translate({x},{y}) rotate({rot})"><rect x="-17" y="-30" width="34" height="60" rx="7" fill="{TXT}"/><rect x="-13" y="-24" width="26" height="46" rx="3" fill="{tela}"/></g>'

def cao(x,y,esc=1):
    return f'''<g transform="translate({x},{y}) scale({esc})">
<ellipse cx="0" cy="0" rx="46" ry="26" fill="#C98A4B"/>
<rect x="-34" y="10" width="14" height="34" rx="6" fill="#B07638"/><rect x="18" y="10" width="14" height="34" rx="6" fill="#B07638"/>
<path d="M44 -6 Q70 -30 62 -50" stroke="#C98A4B" stroke-width="12" fill="none" stroke-linecap="round"/>
<circle cx="-48" cy="-18" r="24" fill="#C98A4B"/><ellipse cx="-70" cy="-24" rx="9" ry="22" fill="#8A5524" transform="rotate(12 -70 -24)"/>
<ellipse cx="-62" cy="-12" rx="12" ry="9" fill="#F3D2A4"/><circle cx="-70" cy="-16" r="4.5" fill="{TXT}"/><circle cx="-46" cy="-26" r="3.6" fill="{TXT}"/>
<path d="M-58 -2 Q-52 6 -44 -2" stroke="{VERM}" stroke-width="4" fill="#E86A6A" stroke-linecap="round"/>
</g>'''

def coracao(x,y,esc=1,cor=VERM,op=1):
    return f'<g transform="translate({x},{y}) scale({esc})" opacity="{op}"><path d="M0 12 C-30 -10 -22 -30 -9 -30 C-3 -30 0 -24 0 -22 C0 -24 3 -30 9 -30 C22 -30 30 -10 0 12Z" fill="{cor}"/></g>'

def sombra(x,y,w=70): return f'<ellipse cx="{x}" cy="{y}" rx="{w}" ry="10" fill="#000" opacity=".12"/>'

cenas={}

# 1) Perdeu algo em Brusque?
p,_,_=pessoa(300,500,1.15,pele="#C98E67",cabelo="#2B1A12",estilo="longo",camisa="#E8A100",calca="#23405E",braco_e=150,braco_d=30,triste=True)
cenas["slide-1"]=fundo(sombra(300,505,70)+p+
   balao(190,190,"?")+balao(420,160,"?",VERDE,22)+balao(470,260,"?",ESC,18)+
   carteira(120,300,-18)+chave(450,330,22)+
   '<path d="M130 330 Q150 370 175 380" stroke="#14231A" stroke-width="3" stroke-dasharray="6 7" fill="none" opacity=".4"/>')

# 2) Veja no mapa
p,_,(rx,ry)=pessoa(165,505,1.1,pele="#8D5A3C",cabelo="#1E1410",estilo="cacheado",camisa=VERM,calca="#2B3A55",braco_e=110,braco_d=-20)
mapa=f'''<g transform="translate(330,150)"><rect x="0" y="0" width="230" height="190" rx="20" fill="#fff" stroke="{ESC}" stroke-width="5"/>
<path d="M0 60 L230 80 M0 130 L230 110 M70 0 L90 190 M160 0 L140 190" stroke="#D6E7D8" stroke-width="14" />
<rect x="104" y="96" width="42" height="34" rx="4" fill="#CFE6D2"/>
<path d="M0 100 Q80 60 230 130" stroke="#7FB9E8" stroke-width="12" fill="none" opacity=".7"/></g>'''
cenas["slide-2"]=fundo(sombra(165,510,64)+p+mapa+pino(445,215,1.1)+pino(380,290,.7,VERDE)+pino(505,300,.7,VERDE)+celular(205,330,-10))

# 3) Fale direto
p1,_,(rx1,ry1)=pessoa(130,510,1.0,pele="#E8B58E",cabelo="#3B2417",estilo="coque",camisa=VERDE,calca="#23405E",braco_e=110,braco_d=-60,saia=True)
p2,_,(rx2,ry2)=pessoa(470,510,1.0,pele="#B97A56",cabelo="#1E1410",estilo="curto",camisa=AMA,calca="#2B3A55",braco_e=-120,braco_d=70)
zap=lambda x,y,w,txt,cor,tc: f'<rect x="{x}" y="{y}" width="{w}" height="46" rx="18" fill="{cor}"/><text x="{x+w/2}" y="{y+29}" font-family="Arial" font-weight="700" font-size="19" fill="{tc}" text-anchor="middle">{txt}</text>'
cenas["slide-3"]=fundo(sombra(130,515,58)+sombra(470,515,58)+p1+p2+
    zap(225,170,190,"É meu! 🎉","#fff",TXT)+zap(245,235,185,"Pode buscar!",f"#25D366","#fff")+zap(225,300,160,"Combinado 👍","#fff",TXT)+
    f'<g transform="translate(300,110)"><circle r="30" fill="#25D366"/><path d="M-12 14 L-9 4 A15 15 0 1 1 0 15 Z" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/></g>')

# 4) Ajude o bairro
p1,_,(rx1,ry1)=pessoa(185,510,1.1,pele="#E8B58E",cabelo="#6B3E1E",estilo="curto",camisa=VERDE,calca="#23405E",braco_e=90,braco_d=-10)
p2,_,(rx2,ry2)=pessoa(405,510,1.1,pele="#C98E67",cabelo="#2B1A12",estilo="longo",camisa="#E8A100",calca="#23405E",braco_e=190,braco_d=80)
cenas["slide-4"]=fundo(sombra(185,515,60)+sombra(405,515,60)+p1+p2+
    carteira(300,300,0,1.2)+coracao(290,200,1.6)+coracao(215,165,.9,VERM,.8)+coracao(375,160,.8,"#E8A100",.9)+
    cao(515,505,.85))

import os
os.makedirs("svg",exist_ok=True)
for n,s in cenas.items(): open(f"svg/{n}.svg","w").write(s)
