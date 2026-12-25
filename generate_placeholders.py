#!/usr/bin/env python3
import os

os.makedirs('public/images', exist_ok=True)

def write_svg(filename, content):
    path = os.path.join('public/images', filename)
    with open(path, 'w', encoding='utf-8') as f:
        f.write(content.strip())
    print(f"Generated {path}")

# 1. Logo
write_svg('logo.svg', '''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 100" width="400" height="100">
  <defs>
    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#F59E0B" />
      <stop offset="50%" stop-color="#D97706" />
      <stop offset="100%" stop-color="#B45309" />
    </linearGradient>
    <linearGradient id="blueGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E3A8A" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="2" stdDeviation="3" flood-opacity="0.25"/>
    </filter>
  </defs>

  <!-- Emblem Icon -->
  <g transform="translate(15, 10)">
    <!-- Outer Shield / Circle -->
    <circle cx="40" cy="40" r="38" fill="url(#blueGrad)" stroke="url(#goldGrad)" stroke-width="2.5" filter="url(#shadow)"/>
    
    <!-- Alliance Fourfold Symbol Minimal Representation (Cross, Laver, Pitcher, Crown) -->
    <!-- Cross -->
    <path d="M 40 18 L 40 62 M 28 32 L 52 32" stroke="#FFFFFF" stroke-width="4.5" stroke-linecap="round"/>
    
    <!-- Crown at top -->
    <path d="M 32 20 L 35 24 L 40 19 L 45 24 L 48 20 L 47 26 L 33 26 Z" fill="url(#goldGrad)"/>
    
    <!-- Golden Dove / Flame Wings -->
    <path d="M 40 38 Q 48 30 58 35 Q 52 46 40 48 Q 28 46 22 35 Q 32 30 40 38 Z" fill="url(#goldGrad)" opacity="0.85"/>
    
    <circle cx="40" cy="40" r="3" fill="#FFFFFF"/>
  </g>

  <!-- Text -->
  <g transform="translate(105, 26)">
    <text x="0" y="24" font-family="'Montserrat', 'Inter', sans-serif" font-size="24" font-weight="800" fill="#0F172A" letter-spacing="1.5">
      HENDRINA
    </text>
    <text x="145" y="24" font-family="'Montserrat', 'Inter', sans-serif" font-size="24" font-weight="400" fill="#D97706" letter-spacing="1.5">
      ALLIANCE
    </text>
    <text x="1" y="46" font-family="'Inter', sans-serif" font-size="12" font-weight="600" fill="#64748B" letter-spacing="3.5">
      CHURCH • SOUTH AFRICA
    </text>
  </g>
</svg>
''')

# 2. Hero Background - Worship
write_svg('hero-worship.svg', '''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0A1128" />
      <stop offset="40%" stop-color="#101F42" />
      <stop offset="70%" stop-color="#2D1B4E" />
      <stop offset="100%" stop-color="#0B0F19" />
    </linearGradient>
    <radialGradient id="stageLight" cx="50%" cy="30%" r="60%">
      <stop offset="0%" stop-color="#F59E0B" stop-opacity="0.45" />
      <stop offset="40%" stop-color="#3B82F6" stop-opacity="0.25" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
    <linearGradient id="beam1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#FCD34D" stop-opacity="0.35" />
      <stop offset="100%" stop-color="#1E3A8A" stop-opacity="0" />
    </linearGradient>
    <linearGradient id="beam2" x1="100%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#60A5FA" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#312E81" stop-opacity="0" />
    </linearGradient>
  </defs>

  <rect width="100%" height="100%" fill="url(#bg)"/>
  <rect width="100%" height="100%" fill="url(#stageLight)"/>

  <!-- Light Beams -->
  <polygon points="960,0 200,1080 400,1080" fill="url(#beam1)"/>
  <polygon points="960,0 1520,1080 1720,1080" fill="url(#beam2)"/>
  <polygon points="960,0 800,1080 1120,1080" fill="url(#beam1)" opacity="0.6"/>

  <!-- Glowing Cross Silhouette in the center background -->
  <g transform="translate(960, 280)" opacity="0.8">
    <circle cx="0" cy="50" r="140" fill="#F59E0B" opacity="0.25" filter="blur(20px)"/>
    <path d="M 0,-40 L 0,160 M -50,15 L 50,15" stroke="#FFFFFF" stroke-width="12" stroke-linecap="round" opacity="0.9"/>
  </g>

  <!-- Stage Platform -->
  <ellipse cx="960" cy="850" rx="900" ry="200" fill="#0D1527" opacity="0.8"/>

  <!-- Crowd Silhouettes with raised hands in worship -->
  <g fill="#060A12">
    <!-- Base crowd wave -->
    <path d="M 0,1080 L 0,860 Q 200,820 400,850 T 800,830 T 1200,860 T 1600,820 T 1920,850 L 1920,1080 Z"/>
    
    <!-- Individual silhouettes & raised hands -->
    <!-- Person 1 -->
    <circle cx="280" cy="810" r="28"/>
    <path d="M 240,900 C 240,840 320,840 320,900 Z"/>
    <path d="M 255,830 L 220,740 L 210,745 M 240,830 L 215,735" stroke="#060A12" stroke-width="12" stroke-linecap="round"/>
    
    <!-- Person 2 Raised Both Hands -->
    <circle cx="560" cy="780" r="32"/>
    <path d="M 500,900 C 500,820 620,820 620,900 Z"/>
    <path d="M 525,820 L 480,700 L 460,710" stroke="#060A12" stroke-width="14" stroke-linecap="round"/>
    <path d="M 595,820 L 640,700 L 660,710" stroke="#060A12" stroke-width="14" stroke-linecap="round"/>

    <!-- Person 3 Center Stage worshiper -->
    <circle cx="960" cy="790" r="30"/>
    <path d="M 910,910 C 910,830 1010,830 1010,910 Z"/>
    <path d="M 930,830 L 890,720" stroke="#060A12" stroke-width="12" stroke-linecap="round"/>
    <path d="M 990,830 L 1030,720" stroke="#060A12" stroke-width="12" stroke-linecap="round"/>

    <!-- Person 4 -->
    <circle cx="1380" cy="770" r="32"/>
    <path d="M 1320,900 C 1320,820 1440,820 1440,900 Z"/>
    <path d="M 1345,810 L 1300,690" stroke="#060A12" stroke-width="13" stroke-linecap="round"/>
    <path d="M 1415,810 L 1460,690" stroke="#060A12" stroke-width="13" stroke-linecap="round"/>

    <!-- Person 5 -->
    <circle cx="1680" cy="800" r="30"/>
    <path d="M 1630,900 C 1630,835 1730,835 1730,900 Z"/>
    <path d="M 1650,830 L 1610,730" stroke="#060A12" stroke-width="12" stroke-linecap="round"/>
    <path d="M 1710,830 L 1750,730" stroke="#060A12" stroke-width="12" stroke-linecap="round"/>
  </g>

  <!-- Ambient Golden Dust / Bokeh -->
  <g fill="#F59E0B" opacity="0.3">
    <circle cx="340" cy="400" r="6"/>
    <circle cx="680" cy="320" r="8"/>
    <circle cx="890" cy="220" r="4"/>
    <circle cx="1120" cy="280" r="7"/>
    <circle cx="1450" cy="390" r="5"/>
    <circle cx="1200" cy="500" r="9"/>
    <circle cx="750" cy="480" r="11"/>
    <circle cx="500" cy="600" r="6"/>
  </g>
</svg>
''')

# 3. Hero Background - Community
write_svg('hero-community.svg', '''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <defs>
    <linearGradient id="commBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A" />
      <stop offset="50%" stop-color="#1E293B" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
    <radialGradient id="sunGlow" cx="70%" cy="40%" r="50%">
      <stop offset="0%" stop-color="#FDE68A" stop-opacity="0.35" />
      <stop offset="50%" stop-color="#F59E0B" stop-opacity="0.15" />
      <stop offset="100%" stop-color="#000000" stop-opacity="0" />
    </radialGradient>
  </defs>

  <rect width="100%" height="100%" fill="url(#commBg)"/>
  <rect width="100%" height="100%" fill="url(#sunGlow)"/>

  <!-- Architecture lines - Church Sanctuary arches -->
  <g stroke="#334155" stroke-width="2" fill="none" opacity="0.6">
    <path d="M 400,1080 L 400,400 Q 960,100 1520,400 L 1520,1080"/>
    <path d="M 600,1080 L 600,500 Q 960,250 1320,500 L 1320,1080"/>
    <line x1="960" y1="180" x2="960" y2="1080"/>
  </g>

  <!-- Large Center Cross -->
  <g transform="translate(960, 360)">
    <path d="M 0,-120 L 0,280 M -100,-20 L 100,-20" stroke="#F59E0B" stroke-width="8" stroke-linecap="round" opacity="0.7"/>
    <circle cx="0" cy="40" r="120" fill="none" stroke="#F59E0B" stroke-width="3" stroke-dasharray="8 8" opacity="0.4"/>
  </g>

  <!-- Warm Community Silhouette foreground -->
  <g fill="#090E17">
    <path d="M 0,1080 L 0,880 Q 480,820 960,860 T 1920,840 L 1920,1080 Z"/>
  </g>
</svg>
''')

# 4. Hero Background - Sanctuary Exterior
write_svg('hero-sanctuary.svg', '''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1920 1080" width="1920" height="1080">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#1E3A8A" />
      <stop offset="40%" stop-color="#3B82F6" />
      <stop offset="70%" stop-color="#F59E0B" />
      <stop offset="100%" stop-color="#1E293B" />
    </linearGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#skyGrad)"/>
  
  <!-- Church Steeple Silhouette & Mpumalanga Highveld Horizons -->
  <g fill="#0B132B">
    <!-- Highveld Rolling Hills -->
    <path d="M 0,1080 L 0,720 Q 400,660 800,700 T 1600,680 T 1920,700 L 1920,1080 Z" opacity="0.7"/>
    <!-- Foreground Church Structure -->
    <path d="M 680,1080 L 680,600 L 880,480 L 880,240 L 910,120 L 940,240 L 940,480 L 1140,600 L 1140,1080 Z"/>
    <!-- Cross on top of steeple -->
    <path d="M 910,120 L 910,70 M 895,85 L 925,85" stroke="#F59E0B" stroke-width="5" stroke-linecap="round"/>
  </g>
</svg>
''')

# 5. 5-Photo Collage for Formula 4
def make_collage_card(filename, title, subtitle, bg_color1, bg_color2, icon_path):
    svg = f'''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="600" height="600">
  <defs>
    <linearGradient id="cardGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{bg_color1}" />
      <stop offset="100%" stop-color="{bg_color2}" />
    </linearGradient>
    <linearGradient id="goldAccent" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" />
      <stop offset="100%" stop-color="#D97706" />
    </linearGradient>
  </defs>
  <rect width="600" height="600" fill="url(#cardGrad)"/>
  
  <!-- Decorative Pattern -->
  <g stroke="#FFFFFF" stroke-opacity="0.08" stroke-width="1.5">
    <circle cx="300" cy="240" r="160" fill="none"/>
    <circle cx="300" cy="240" r="120" fill="none"/>
    <circle cx="300" cy="240" r="80" fill="none"/>
  </g>

  <!-- Center Graphic Icon -->
  <g transform="translate(300, 240) scale(1.8)">
    {icon_path}
  </g>

  <!-- Card Overlay -->
  <rect y="440" width="600" height="160" fill="#0A1128" fill-opacity="0.85"/>
  <rect y="438" width="600" height="3" fill="url(#goldAccent)"/>

  <!-- Text -->
  <text x="40" y="500" font-family="'Montserrat', sans-serif" font-size="28" font-weight="700" fill="#FFFFFF">
    {title}
  </text>
  <text x="40" y="535" font-family="'Inter', sans-serif" font-size="16" font-weight="500" fill="#CBD5E1">
    {subtitle}
  </text>
</svg>
'''
    write_svg(filename, svg)

# Collage 1: Welcoming Community
make_collage_card(
    'collage-1.svg',
    'Warm Fellowship',
    'A home where everyone belongs & is loved',
    '#1E3A8A', '#0F172A',
    '<circle cx="0" cy="-20" r="22" fill="#F59E0B"/><path d="M -40,30 C -40,-10 40,-10 40,30 Z" fill="#F59E0B"/><circle cx="-35" cy="-10" r="16" fill="#FFFFFF" opacity="0.8"/><path d="M -60,35 C -60,5 0,5 0,35 Z" fill="#FFFFFF" opacity="0.8"/><circle cx="35" cy="-10" r="16" fill="#FFFFFF" opacity="0.8"/><path d="M 0,35 C 0,5 60,5 60,35 Z" fill="#FFFFFF" opacity="0.8"/>'
)

# Collage 2: Dynamic Worship
make_collage_card(
    'collage-2.svg',
    'Heartfelt Worship',
    'Encountering God in spirit and in truth',
    '#4C1D95', '#1E1B4B',
    '<path d="M 0,-40 L 0,30 M -25,-15 L 25,-15" stroke="#F59E0B" stroke-width="6" stroke-linecap="round"/><path d="M -35,30 L -20,-5 L -10,30 M 10,30 L 20,-5 L 35,30" stroke="#FFFFFF" stroke-width="4" stroke-linecap="round"/>'
)

# Collage 3: Kids Ministry
make_collage_card(
    'collage-3.svg',
    'Alliance Kids',
    'Fun, safe, Bible-rooted adventures for children',
    '#047857', '#064E3B',
    '<circle cx="0" cy="-25" r="18" fill="#FBBF24"/><path d="M -25,25 C -25,0 25,0 25,25 Z" fill="#FBBF24"/><path d="M -15,-40 Q 0,-55 15,-40" stroke="#FFFFFF" stroke-width="4" fill="none"/><circle cx="-8" cy="-27" r="2.5" fill="#1E293B"/><circle cx="8" cy="-27" r="2.5" fill="#1E293B"/><path d="M -8,-18 Q 0,-10 8,-18" stroke="#1E293B" stroke-width="3" fill="none"/>'
)

# Collage 4: Life Groups
make_collage_card(
    'collage-4.svg',
    'Life Groups & Prayer',
    'Growing together across Hendrina homes',
    '#B45309', '#78350F',
    '<circle cx="0" cy="0" r="35" fill="none" stroke="#FDE68A" stroke-width="4"/><path d="M 0,-25 L 0,25 M -25,0 L 25,0" stroke="#FFFFFF" stroke-width="4"/><circle cx="-25" cy="-25" r="8" fill="#F59E0B"/><circle cx="25" cy="-25" r="8" fill="#F59E0B"/><circle cx="25" cy="25" r="8" fill="#F59E0B"/><circle cx="-25" cy="25" r="8" fill="#F59E0B"/>'
)

# Collage 5: Sunday Word
make_collage_card(
    'collage-5.svg',
    'The Living Word',
    'Transformative, practical biblical teaching',
    '#1F2937', '#111827',
    '<path d="M -35,-20 L 0,-10 L 35,-20 L 35,25 L 0,35 L -35,25 Z" fill="#F59E0B" opacity="0.3"/><path d="M 0,-10 L 0,35" stroke="#F59E0B" stroke-width="4"/><path d="M -30,-15 L 0,-6 L 30,-15 L 30,22 L 0,30 L -30,22 Z" stroke="#FFFFFF" stroke-width="3" fill="none"/>'
)

# 6. Staff & Leaders Portraits (6 avatars)
def make_staff_avatar(filename, name, role, initials, color_bg):
    svg = f'''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 450" width="400" height="450">
  <defs>
    <linearGradient id="bgG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{color_bg}" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
    <linearGradient id="gold" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#F59E0B" />
      <stop offset="100%" stop-color="#D97706" />
    </linearGradient>
  </defs>
  
  <rect width="400" height="450" rx="16" fill="url(#bgG)"/>
  
  <!-- Subtle lighting circles -->
  <circle cx="200" cy="180" r="140" fill="#FFFFFF" opacity="0.04"/>
  <circle cx="200" cy="180" r="90" fill="#F59E0B" opacity="0.1"/>

  <!-- Stylized Person Portrait -->
  <g transform="translate(200, 180)">
    <!-- Shoulders / Torso -->
    <path d="M -85,140 C -85,50 85,50 85,140 Z" fill="#1E293B"/>
    <!-- Collar / Tie / Scarf detail -->
    <polygon points="0,50 -25,95 25,95" fill="url(#gold)" opacity="0.9"/>
    <!-- Head -->
    <ellipse cx="0" cy="0" rx="55" ry="65" fill="#E2E8F0"/>
    <!-- Hair / Styling -->
    <path d="M -55,-10 C -55,-60 55,-60 55,-10 C 55,-30 -55,-30 -55,-10 Z" fill="#0F172A"/>
    <!-- Initials badge in center -->
    <text x="0" y="12" font-family="'Montserrat', sans-serif" font-size="28" font-weight="800" fill="#1E3A8A" text-anchor="middle">
      {initials}
    </text>
  </g>

  <!-- Lower Banner -->
  <rect y="350" width="400" height="100" fill="#0A0F1D" fill-opacity="0.9"/>
  <rect y="348" width="400" height="2" fill="url(#gold)"/>
  
  <text x="200" y="388" font-family="'Montserrat', sans-serif" font-size="20" font-weight="700" fill="#FFFFFF" text-anchor="middle">
    {name}
  </text>
  <text x="200" y="415" font-family="'Inter', sans-serif" font-size="14" font-weight="500" fill="#F59E0B" text-anchor="middle">
    {role}
  </text>
</svg>
'''
    write_svg(filename, svg)

make_staff_avatar('staff-pastor-lead.svg', 'Rev. Dr. David Sithole', 'Senior Pastor', 'DS', '#1E3A8A')
make_staff_avatar('staff-pastor-assoc.svg', 'Pastor Michael Ndlovu', 'Associate Pastor', 'MN', '#1E293B')
make_staff_avatar('staff-worship.svg', 'Nomsa Dlamini', 'Worship Director', 'ND', '#4338CA')
make_staff_avatar('staff-youth.svg', 'Sipho Mthembu', 'Youth & Young Adults', 'SM', '#065F46')
make_staff_avatar('staff-kids.svg', 'Grace Van Der Merwe', 'Alliance Kids Director', 'GV', '#9A3412')
make_staff_avatar('staff-admin.svg', 'Lerato Khumalo', 'Church Administrator', 'LK', '#374151')

# 7. Sermon Covers
def make_sermon_cover(filename, title, series, speaker):
    svg = f'''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="sermonBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0F172A" />
      <stop offset="50%" stop-color="#1E293B" />
      <stop offset="100%" stop-color="#0A1128" />
    </linearGradient>
    <linearGradient id="goldText" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#FCD34D" />
      <stop offset="100%" stop-color="#F59E0B" />
    </linearGradient>
  </defs>

  <rect width="800" height="450" fill="url(#sermonBg)"/>
  
  <!-- Architectural Cross & Rays -->
  <g opacity="0.15">
    <circle cx="650" cy="225" r="200" fill="none" stroke="#F59E0B" stroke-width="4"/>
    <circle cx="650" cy="225" r="140" fill="none" stroke="#F59E0B" stroke-width="2"/>
    <path d="M 650,45 L 650,405 M 550,150 L 750,150" stroke="#FFFFFF" stroke-width="8"/>
  </g>

  <!-- Tag / Series Badge -->
  <rect x="60" y="60" width="160" height="32" rx="16" fill="#F59E0B" fill-opacity="0.2"/>
  <text x="140" y="82" font-family="'Inter', sans-serif" font-size="13" font-weight="700" fill="#FCD34D" text-anchor="middle" letter-spacing="1">
    CURRENT SERIES
  </text>

  <!-- Title & Series -->
  <text x="60" y="160" font-family="'Montserrat', sans-serif" font-size="42" font-weight="900" fill="#FFFFFF">
    {title}
  </text>
  <text x="60" y="210" font-family="'Newsreader', Georgia, serif" font-size="24" font-style="italic" fill="url(#goldText)">
    {series}
  </text>

  <!-- Speaker and Church -->
  <line x1="60" y1="280" x2="350" y2="280" stroke="#334155" stroke-width="2"/>
  <text x="60" y="325" font-family="'Inter', sans-serif" font-size="18" font-weight="600" fill="#E2E8F0">
    Speaker: {speaker}
  </text>
  <text x="60" y="355" font-family="'Inter', sans-serif" font-size="14" font-weight="400" fill="#94A3B8">
    Hendrina Alliance Church • Mpumalanga
  </text>

  <!-- Play Button Watermark -->
  <g transform="translate(650, 225) scale(1.3)" opacity="0.9">
    <circle cx="0" cy="0" r="45" fill="#F59E0B"/>
    <polygon points="-12,-20 -12,20 22,0" fill="#0F172A"/>
  </g>
</svg>
'''
    write_svg(filename, svg)

make_sermon_cover('sermon-unshakable.svg', 'Unshakable Faith', 'The Epistles to the Hebrews', 'Rev. Dr. David Sithole')
make_sermon_cover('sermon-body.svg', 'One Body, One Mission', 'Living in Unity and Power', 'Pastor Michael Ndlovu')
make_sermon_cover('sermon-spirit.svg', 'Walking in the Spirit', 'The Fruit of Grace in Daily Life', 'Rev. Dr. David Sithole')
make_sermon_cover('sermon-hope.svg', 'Hope for the Valley', 'Trusting God When Life Hurts', 'Nomsa Dlamini')

# 8. Ministry Card Placeholders
def make_ministry_card(filename, title, subtitle, color1, color2):
    svg = f'''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 400" width="600" height="400">
  <defs>
    <linearGradient id="minG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="{color1}" />
      <stop offset="100%" stop-color="{color2}" />
    </linearGradient>
  </defs>
  <rect width="600" height="400" fill="url(#minG)"/>
  
  <g stroke="#FFFFFF" stroke-opacity="0.1" stroke-width="2">
    <circle cx="500" cy="100" r="180" fill="none"/>
    <circle cx="500" cy="100" r="100" fill="none"/>
  </g>

  <!-- Content Box -->
  <rect y="260" width="600" height="140" fill="#0A1128" fill-opacity="0.85"/>
  <rect y="258" width="600" height="3" fill="#F59E0B"/>

  <text x="40" y="315" font-family="'Montserrat', sans-serif" font-size="26" font-weight="800" fill="#FFFFFF">
    {title}
  </text>
  <text x="40" y="350" font-family="'Inter', sans-serif" font-size="15" font-weight="500" fill="#CBD5E1">
    {subtitle}
  </text>
</svg>
'''
    write_svg(filename, svg)

make_ministry_card('ministry-kids.svg', 'Alliance Kids', 'Ages 2 - 12 • Safe, joyful, Christ-centered growth', '#0284C7', '#0369A1')
make_ministry_card('ministry-youth.svg', 'Ignite Youth & Young Adults', 'Fridays 18:30 • Passionate praise, real conversations', '#7C3AED', '#5B21B6')
make_ministry_card('ministry-women.svg', 'Alliance Women of Grace', 'Monthly Gatherings • Discipleship, prayer & compassion', '#BE185D', '#9D174D')
make_ministry_card('ministry-men.svg', 'Men of Integrity & Honor', 'Saturdays 07:00 • Biblical brotherhood & leadership', '#1E3A8A', '#172554')
make_ministry_card('ministry-worship.svg', 'Worship & Creative Arts', 'Lifting up the name of Jesus with musical excellence', '#D97706', '#92400E')
make_ministry_card('ministry-outreach.svg', 'Hendrina Hope & Outreach', 'Food parcels, school support & sharing the Gospel', '#059669', '#047857')

# 9. Event Images
def make_event_card(filename, title, date_str, time_str):
    svg = f'''
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 350" width="600" height="350">
  <defs>
    <linearGradient id="evG" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1E293B" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
  </defs>
  <rect width="600" height="350" fill="url(#evG)"/>
  
  <circle cx="500" cy="180" r="160" fill="#F59E0B" opacity="0.06"/>
  
  <!-- Date Badge -->
  <rect x="40" y="40" width="100" height="80" rx="12" fill="#F59E0B"/>
  <text x="90" y="75" font-family="'Montserrat', sans-serif" font-size="24" font-weight="900" fill="#0F172A" text-anchor="middle">
    {date_str.split()[0]}
  </text>
  <text x="90" y="102" font-family="'Inter', sans-serif" font-size="14" font-weight="700" fill="#0F172A" text-anchor="middle">
    {' '.join(date_str.split()[1:])}
  </text>

  <!-- Title & Time -->
  <text x="40" y="180" font-family="'Montserrat', sans-serif" font-size="28" font-weight="800" fill="#FFFFFF">
    {title}
  </text>
  <text x="40" y="220" font-family="'Inter', sans-serif" font-size="16" font-weight="500" fill="#CBD5E1">
    🕒 {time_str} • Hendrina Alliance Sanctuary
  </text>
  <text x="40" y="255" font-family="'Inter', sans-serif" font-size="14" font-weight="400" fill="#94A3B8">
    Free Admission • Everyone Welcome
  </text>
</svg>
'''
    write_svg(filename, svg)

make_event_card('event-sunday.svg', 'Sunday Celebration Service', 'SUN EVERY WEEK', '09:00 AM & 17:30 PM')
make_event_card('event-prayer.svg', 'Night of Miracle & Intercession', 'WED 05 NOV', '18:00 - 19:30 PM')
make_event_card('event-youthcamp.svg', 'Ignite Youth Conference 2026', 'FRI 14 NOV', '18:00 (All Weekend)')
make_event_card('event-outreach.svg', 'Hendrina Community Food Relief', 'SAT 22 NOV', '08:30 - 13:00 PM')

print("All placeholder images created successfully!")

