import { Product } from '../types';

export const PRODUCTS: Product[] = [
  {
    id: 'glow-oil',
    title: 'African Botanical Glow Oil',
    subtitle: 'Huile Botanique Éclat Sublime',
    category: 'Soins & Huiles',
    price: 18500,
    priceUsd: 30,
    rating: 4.8,
    reviewsCount: 128,
    badge: 'Limited Edition',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAupNKnnJI8nKtaYLJY-rLrdr2BcX_pYjuorEP9xW435AuFAblL-7dRCBMqxSe4Noq_UBekSS1qIwqWh_MPZQ31KozVc-agfqUlhEwVdWFEJVCaRQWPXNxnuTcEXbZBj9bTMWQ_O0UhXe3dvVKhLKDjLQicm5tmxrfRl6TiCoufXHxpRdQVvWutz8K4NLE3G9Qpnd7nupBkoLNV9Fc5eh5jOmH5vmJqP7T54ijy359zjc7N5xR_7cCcQQ',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuAupNKnnJI8nKtaYLJY-rLrdr2BcX_pYjuorEP9xW435AuFAblL-7dRCBMqxSe4Noq_UBekSS1qIwqWh_MPZQ31KozVc-agfqUlhEwVdWFEJVCaRQWPXNxnuTcEXbZBj9bTMWQ_O0UhXe3dvVKhLKDjLQicm5tmxrfRl6TiCoufXHxpRdQVvWutz8K4NLE3G9Qpnd7nupBkoLNV9Fc5eh5jOmH5vmJqP7T54ijy359zjc7N5xR_7cCcQQ',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuC99drMOwRTcp24pqyNA7Thz8s-VcvL-FMVi9vs_BkkjfObxppIsu0NVbYV1mtGcZwCffLAAezqTTY477jTFacFtwROtAIb-0SiphGEzC-e33N-Ji6SMIAy2gz_Zi9ecFg1zJ-52e17owt4FDDkdPyTOdrwdlkjQ36N_2RkS0s6HQq6vYTyD3NoYf-qReOQWBl9BBd2f6xW3Js48ecT4MqRVo1WkSF56j4PyjWX501zEjhQPLcjdgNRiw',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBLwYc02pUJgW_LYhOnHLZ0C7dz7tTk3XHSarl7B_os4MVVt5wdqv0JoRF18aTORnFxINP8-LXcs7PNLWKU7h_W9KBMdIhf9uSDZvD_vB38dpE2LTunkp9sPm5RvnJKNhpTimdUcuDMPJkPJQUgWHonRPUf03rD3nCvIBBB_mKdZRwmKffC5BTfoLnDcWBx9ody1n87LY89WDydJ0lPWZzWXRKqAsC3wlCsEtJ_oLX546nGQyVk0PogwA'
    ],
    volumeOptions: ['30ml', '50ml', '100ml'],
    description: 'Inspirée par les rituels de beauté ancestraux du Sahel, notre Huile Botanique Éclat associe l’huile de graines de melon du Kalahari à un extrait de Baobab éthiquement sourcé. Ces ingrédients sacrés protègent et illuminent la peau depuis des générations.',
    rootsStory: 'Récoltée au sein de coopératives féminines en Afrique de l’Ouest, chaque flacon soutient un artisanat équitable et préserve le savoir-faire de nos aînées.',
    ingredients: ['Huile de graines de Melon du Kalahari', 'Beurre de Karité bio équitable', 'Extrait pur de Baobab', 'Huile de Rosemusquée', 'Vitamine E naturelle'],
    ritualSteps: '3 gouttes, deux fois par jour. Le matin au soleil, le soir sous la lune. Masser délicatement sur le visage et le cou par mouvements circulaires ascendants.'
  },
  {
    id: 'moringa-serum',
    title: 'Moringa Glow Serum',
    subtitle: 'Sérum Régénérant & Illuminateur',
    category: 'Soins & Huiles',
    price: 14500,
    priceUsd: 24,
    rating: 4.8,
    reviewsCount: 84,
    badge: 'New',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_gLcxeYoZfiTWlJ0vxz9MKaai5DkMAa0obPRJNSplR37HXc4txbI1tUYhYNAUD0ExV--_g5kHPO8lhRdTCU8jrbPCPg_uTJYwKpZfA7UmYok9otyuxdnak80CFY_aisbN8TWMuvd8BK_Fxvr7eyR2SNKcBL-M6ULXGoaBErVfUFYQWdPf-CqgFL1Vrzds_FWEmu8viUF40HRAgusmgZ-KAoAH6pczgljos0InVn0nYUeABBZEScLSOA',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuD_gLcxeYoZfiTWlJ0vxz9MKaai5DkMAa0obPRJNSplR37HXc4txbI1tUYhYNAUD0ExV--_g5kHPO8lhRdTCU8jrbPCPg_uTJYwKpZfA7UmYok9otyuxdnak80CFY_aisbN8TWMuvd8BK_Fxvr7eyR2SNKcBL-M6ULXGoaBErVfUFYQWdPf-CqgFL1Vrzds_FWEmu8viUF40HRAgusmgZ-KAoAH6pczgljos0InVn0nYUeABBZEScLSOA'
    ],
    volumeOptions: ['30ml', '50ml'],
    description: 'Un concentré d’huile de Moringa pure pressée à froid, gorgé d’antioxydants et de phytonutriments pour redonner vitalité et éclat aux peaux ternes ou fatiguées.',
    ingredients: ['Huile de Moringa Oleifera bio', 'Huile de Marula', 'Huile essentielle de Néroli'],
    ritualSteps: 'Appliquer 2 à 3 gouttes sur une peau nettoyée avant votre crème ou huile scellante.'
  },
  {
    id: 'raffia-clutch',
    title: 'Heritage Raffia Clutch',
    subtitle: 'Pochette Artisanale en Raffia & Cuir Terracotta',
    category: 'Confection & Tissus',
    price: 22500,
    priceUsd: 36,
    rating: 4.9,
    reviewsCount: 42,
    badge: 'Artisanal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBXgwoGgF8dSnpXhXufDof_ux9iJCLyTisqdFYXFv0jSGDTTbOoI7YaVfy5k_EQpGCVQgggg0_Yir1NeXGXS-_2wWpzxAR9o3DU4qEdTyvi5QYLcPVL6FZ9TyU2c_wKDRiFb8ljnLwl7UmldL4ENhhpC2AK0xH0tVKZ2XIhzkdK8i3sNKy3K2rUrPhc1YNRVAJCRBSJ3TGr6OxnFPAcMt3nTYtp1Z9nrHpCVYErCJ8oj-Ynacdo__XaPA',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBXgwoGgF8dSnpXhXufDof_ux9iJCLyTisqdFYXFv0jSGDTTbOoI7YaVfy5k_EQpGCVQgggg0_Yir1NeXGXS-_2wWpzxAR9o3DU4qEdTyvi5QYLcPVL6FZ9TyU2c_wKDRiFb8ljnLwl7UmldL4ENhhpC2AK0xH0tVKZ2XIhzkdK8i3sNKy3K2rUrPhc1YNRVAJCRBSJ3TGr6OxnFPAcMt3nTYtp1Z9nrHpCVYErCJ8oj-Ynacdo__XaPA'
    ],
    sizes: ['Taille Unique (28x18cm)'],
    description: 'Tissée à la main par nos maîtres tisserands. Cette pochette élégante marie la fibre naturelle de raffia avec des finitions en cuir véritable teint aux pigments minéraux.'
  },
  {
    id: 'silk-scarf',
    title: 'Ochre Silk Scarf',
    subtitle: 'Écharpe en Soie & Teinture Minérale Ocre',
    category: 'Confection & Tissus',
    price: 19000,
    priceUsd: 31,
    rating: 4.7,
    reviewsCount: 39,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuClsyczwijpsb9libN3sgS7LGFNxB5Qy-z_Zy3YeCEsdJXsa0HjqJ5RhBIWhF6RxUh6AMGncAgl69MFdoFh4DNk2IUFcZ_7iOav2wijAIaismEWAOeCo-J19KeW9fQXoiux68iCNcYZQP-COu6DodJAWiWuFWvsLamShcRFwGhb3qb1mFqB5mWuCSqhov3EhZC1vcIUA1fgl8ekyMwyQJ_EBwpVH3WO3TbWrU2nmoqK1enartBDMiasXQ',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuClsyczwijpsb9libN3sgS7LGFNxB5Qy-z_Zy3YeCEsdJXsa0HjqJ5RhBIWhF6RxUh6AMGncAgl69MFdoFh4DNk2IUFcZ_7iOav2wijAIaismEWAOeCo-J19KeW9fQXoiux68iCNcYZQP-COu6DodJAWiWuFWvsLamShcRFwGhb3qb1mFqB5mWuCSqhov3EhZC1vcIUA1fgl8ekyMwyQJ_EBwpVH3WO3TbWrU2nmoqK1enartBDMiasXQ'
    ],
    sizes: ['Grand Format (180x70cm)'],
    description: 'Une étole vaporeuse en soie légère, teinte à la main avec des argiles naturelles d’Afrique de l’Ouest. Chaque pièce est unique par ses reflets poétiques.'
  },
  {
    id: 'marula-elixir',
    title: 'Golden Marula Elixir',
    subtitle: 'Huile Précieuse de Marula Bio',
    category: 'Soins & Huiles',
    price: 24000,
    priceUsd: 38,
    rating: 4.8,
    reviewsCount: 96,
    badge: 'Eco-Friendly',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCxQzuHZlr_BzPR5OWWZx1bHrmNiFyRaHXp0GfQPAtF85pqM_JUjvscI3C8VrFQWHJR_LdVI3aXmZnIKvIKPt1-S1xSjU_26nflZtClTPZFOfVkpNy61SNgz_Po_jAmHJk4Ni4HRkaj3cGOJnGbaC6Hzw5DHCDz1g0Z04ne-p6Sz20-TRfgF6Y-WWKQevb46yAEyrAG7_cBtd2gFGbMpGsRFBf_b3mIBSd_lVQFzb_vNHlUvoGLNzAqcw',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCxQzuHZlr_BzPR5OWWZx1bHrmNiFyRaHXp0GfQPAtF85pqM_JUjvscI3C8VrFQWHJR_LdVI3aXmZnIKvIKPt1-S1xSjU_26nflZtClTPZFOfVkpNy61SNgz_Po_jAmHJk4Ni4HRkaj3cGOJnGbaC6Hzw5DHCDz1g0Z04ne-p6Sz20-TRfgF6Y-WWKQevb46yAEyrAG7_cBtd2gFGbMpGsRFBf_b3mIBSd_lVQFzb_vNHlUvoGLNzAqcw'
    ],
    volumeOptions: ['30ml', '50ml'],
    description: 'Extraite des noix de Marula sauvages, cet élixir apporte une nutrition intense et veloutée sans laisser de film gras.'
  },
  {
    id: 'nomad-throw',
    title: 'Nomad Loom Throw',
    subtitle: 'Plaid Tissé Traditionnel Kente Moderne',
    category: 'Confection & Tissus',
    price: 32000,
    priceUsd: 50,
    rating: 5.0,
    reviewsCount: 58,
    badge: 'Artisanal',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDF339vzUUrXiPeTvCUvjm4uf6plPmmOdmVrst3FQhzC1m0eZR8eHLbV2B6dady1sFHpnh4uC86_2JBnMoqCzSHG9qAU3m9LEIeNj0_6daEpv6JGxRnnBgTdh-U8l-Sma59C2Bz81G8dE4wliLdZbZm5UKPWQXbSFrY1m9CyMX0Y263jemDoVn-1YjxtwG-GSllIKKfuuVXdpFAOeXPmKwuXvwIokyLnnfoU2vRmroTJs_q74_OIQTDmw',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDF339vzUUrXiPeTvCUvjm4uf6plPmmOdmVrst3FQhzC1m0eZR8eHLbV2B6dady1sFHpnh4uC86_2JBnMoqCzSHG9qAU3m9LEIeNj0_6daEpv6JGxRnnBgTdh-U8l-Sma59C2Bz81G8dE4wliLdZbZm5UKPWQXbSFrY1m9CyMX0Y263jemDoVn-1YjxtwG-GSllIKKfuuVXdpFAOeXPmKwuXvwIokyLnnfoU2vRmroTJs_q74_OIQTDmw'
    ],
    sizes: ['150x200cm'],
    description: 'Motifs géométriques complexes tissés au métier traditionnel. Une pièce d’art textile d’exception pour votre intérieur ou vos tenues d’apparat.'
  },
  {
    id: 'solar-hoops',
    title: 'Solar Flare Hoops',
    subtitle: 'Créoles en Laiton Recyclé Forgé à la Main',
    category: 'Bijoux & Accessoires',
    price: 16500,
    priceUsd: 26,
    rating: 4.8,
    reviewsCount: 19,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBtTbhAO6WOjtTS6hSorJpeZLHceovYfJWXFFnAMAdx0RP99apZXhjrUX58PtFpTfrwPGwkmEdU99mUBacm8i2wSEQOjohfVPTFAISQhwpnP_4tduoSAlx--q4wWdA0j71vzBBuL3HvTH8S3OMxNudJ8-ZfS17kN_XBNG74BJaj_VD4m0i-fbY9MJMxZ6cSLCLWjBiqkFTwOtg8IbjJX7e6xNpDVMnlTu2XAyNTYhE7Or1P6naiKLED8Q',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBtTbhAO6WOjtTS6hSorJpeZLHceovYfJWXFFnAMAdx0RP99apZXhjrUX58PtFpTfrwPGwkmEdU99mUBacm8i2wSEQOjohfVPTFAISQhwpnP_4tduoSAlx--q4wWdA0j71vzBBuL3HvTH8S3OMxNudJ8-ZfS17kN_XBNG74BJaj_VD4m0i-fbY9MJMxZ6cSLCLWjBiqkFTwOtg8IbjJX7e6xNpDVMnlTu2XAyNTYhE7Or1P6naiKLED8Q'
    ],
    description: 'Boucles d’oreilles sculpturales en laiton martelé à Nairobi. Chaque courbe reflète la lumière avec une élégance minérale unique.'
  },
  {
    id: 'evening-serum',
    title: 'Evening Bloom Serum',
    subtitle: 'Élixir de Nuit aux Botaniques du Désert',
    category: 'Soins & Huiles',
    price: 21500,
    priceUsd: 34,
    rating: 4.9,
    reviewsCount: 73,
    badge: 'New',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDfkCNEcLzLWZJ-z_NTWsnDF8CgW0m3X90hReOAoayc_XDQkNQ4ovnPNRIpeow8wXVTcPMdbfiOSZwr_wbwl-RrC7igxP4H2zPiCQLDw2v5Slk3k4h7J_QSdWdvcsO4H7nSQgc7ZxaBoVBkeCCM4GSS641fazM1sGzQfVk2vn7US8W4rb9yk9k5ZYzhFMmTsK-8gkYqFKMDYJeKP803jUdgEE-Vv3oopKgkYb4f1MgzIg0yhsXMoUHrLQ',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDfkCNEcLzLWZJ-z_NTWsnDF8CgW0m3X90hReOAoayc_XDQkNQ4ovnPNRIpeow8wXVTcPMdbfiOSZwr_wbwl-RrC7igxP4H2zPiCQLDw2v5Slk3k4h7J_QSdWdvcsO4H7nSQgc7ZxaBoVBkeCCM4GSS641fazM1sGzQfVk2vn7US8W4rb9yk9k5ZYzhFMmTsK-8gkYqFKMDYJeKP803jUdgEE-Vv3oopKgkYb4f1MgzIg0yhsXMoUHrLQ'
    ],
    volumeOptions: ['30ml', '50ml'],
    description: 'Sérum régénérant nocturne infusé à l’huile de rose sauvage du désert et d’hibiscus pour réveiller un teint repulpé et éclatant.'
  },
  {
    id: 'shea-souffle',
    title: 'Nourishing Shea Soufflé',
    subtitle: 'Crème de Karité Artisanal au Néroli',
    category: 'Soins & Huiles',
    price: 12000,
    priceUsd: 19,
    rating: 4.9,
    reviewsCount: 112,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCFPeFQ5xXPtFhFtsUIRIZmG-JxITgEm7ndLBmcOU549_2LJDvupZac7vK4ES9cBZbO8qlwfDrXYB8Z79SFXoJdMc3Tv9nn4iSFtoBlpwzUSjHAERnRJAfRGBQhWNj5qTvA1-GfvRUo8dJFplp_2e1GXaN0gLdRAFn5QhEe7G5FVucPrAXtdE4m8sxD1bC7MJAb-SGTtR0Vllyi-W6_zL5dfJoPidjy-nbgWSU5tJ4jG7GqDnWOT_i-Yg',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCFPeFQ5xXPtFhFtsUIRIZmG-JxITgEm7ndLBmcOU549_2LJDvupZac7vK4ES9cBZbO8qlwfDrXYB8Z79SFXoJdMc3Tv9nn4iSFtoBlpwzUSjHAERnRJAfRGBQhWNj5qTvA1-GfvRUo8dJFplp_2e1GXaN0gLdRAFn5QhEe7G5FVucPrAXtdE4m8sxD1bC7MJAb-SGTtR0Vllyi-W6_zL5dfJoPidjy-nbgWSU5tJ4jG7GqDnWOT_i-Yg'
    ],
    volumeOptions: ['150ml', '250ml'],
    description: 'Un baume fouetté à la texture de soufflé onctueux. Nourrit en profondeur les peaux sèches avec un parfum subtil de fleur d’oranger.'
  },
  {
    id: 'mudcloth-scarf',
    title: 'Artisan Mudcloth Silk Scarf',
    subtitle: 'Écharpe Soie & Bogolan Teint à la Terre',
    category: 'Confection & Tissus',
    price: 25000,
    priceUsd: 40,
    rating: 4.9,
    reviewsCount: 61,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDv7D6rJJAZ1oqb7cA2H0xtdLeWaOPjGNrD0m5UaFDYRkBvzfaxYsI9djUaT3hQXUAfk0V1Eqin7VDGOrXV8LW4vRY_PoIvMQKqzRq6y5X2EE0U8c_hpT4ObT5v51odneYReVjjdBXY_V-EoUHg7Zy65wvZTq0X52wowHQtX0PRrmbs0kjqQdfc8-V8_CtUIEoESVXiXYEypoIJnH9uaHhyQILL9OVAX17-aOVHLVBScKOAsUA1TDaO5A',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuDv7D6rJJAZ1oqb7cA2H0xtdLeWaOPjGNrD0m5UaFDYRkBvzfaxYsI9djUaT3hQXUAfk0V1Eqin7VDGOrXV8LW4vRY_PoIvMQKqzRq6y5X2EE0U8c_hpT4ObT5v51odneYReVjjdBXY_V-EoUHg7Zy65wvZTq0X52wowHQtX0PRrmbs0kjqQdfc8-V8_CtUIEoESVXiXYEypoIJnH9uaHhyQILL9OVAX17-aOVHLVBScKOAsUA1TDaO5A'
    ],
    sizes: ['Grand Format (200x65cm)'],
    description: 'Fabriquée à partir de soie naturelle teinte selon la méthode ancestrale du Bogolan maliens. Nuances de terre rouge et d’ocre intense.'
  },
  {
    id: 'baobab-candle',
    title: 'Baobab & Bark Candle',
    subtitle: 'Bougie Parfumée dans une Céramique Artisanale',
    category: 'Bijoux & Accessoires',
    price: 10000,
    priceUsd: 16,
    rating: 4.8,
    reviewsCount: 89,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB70GJhn8SNScdhhdG_DAPq-J-dO5EdpAGtFt7tOhCti6W_1UV5eIsr8-DafPoHSorZam7iDV92ZOoNl7QY4tjJ4rNnzuP3CwMG_2XILv8hKjL4lSfqWZTSUSlKE4YwNNbwL1fvPXNCOVvmOYQ5ESYpAENCvNSh3RvriV0EbYHuLJvPPK1VC317Cq88CxtNWsGpXt9sDunBiuolJw67rg9hKS2W5oGx8Q_-gEt-sH1G9N6_msR5kNC9Pg',
    galleryImages: [
      'https://lh3.googleusercontent.com/aida-public/AB6AXuB70GJhn8SNScdhhdG_DAPq-J-dO5EdpAGtFt7tOhCti6W_1UV5eIsr8-DafPoHSorZam7iDV92ZOoNl7QY4tjJ4rNnzuP3CwMG_2XILv8hKjL4lSfqWZTSUSlKE4YwNNbwL1fvPXNCOVvmOYQ5ESYpAENCvNSh3RvriV0EbYHuLJvPPK1VC317Cq88CxtNWsGpXt9sDunBiuolJw67rg9hKS2W5oGx8Q_-gEt-sH1G9N6_msR5kNC9Pg'
    ],
    description: 'Cire de soja 100% végétale coulée dans un contenant en grès céramique fait main. Notes envoûtantes de bois d’écorce de baobab et résine d’ambre.'
  },
  {
    id: 'abomey-bespoke',
    title: 'Mode & Confection sur-mesure',
    subtitle: 'Atelier Abomey-Calavi (Bénin)',
    category: 'Sur-Mesure',
    price: 35000,
    priceUsd: 56,
    rating: 5.0,
    reviewsCount: 104,
    badge: 'Artisanal',
    image: '/src/assets/images/bespoke_kanvo_bogolan_1785328834315.jpg',
    galleryImages: [
      '/src/assets/images/bespoke_kanvo_bogolan_1785328834315.jpg',
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBajzRBNTbGTPRbSqjh0Zu_XlxghFa1Kdb8fHTZAGVjJhXWe-yhv2SfSC8sv8zQzhiDxVcHq85EoL5w1m6LOliMVoJBAbC1c5WobR2-eHLCIY-sgv0GL05Qg6bqgt4cSk5s5zi-1ljkfWm7nIB3lCxj1PTrO-YW72y85Rzooz0pyJghpSdA-mHN6TRZSNf4S_6QGQnS1b2JarNmT72oRh1SmcY3RezxGQH74Qmz2fuvr3WDQQYyznO_Fg'
    ],
    sizes: ['Sur-Mesure Abomey-Calavi', 'Prise de RDV WhatsApp'],
    description: 'Créez votre tenue de haute couture africaine avec notre équipe de maîtres couturiers d’Abomey-Calavi. Choix des étoffes (pagne tissé Kanvo, bogolan, soie) et coupe parfaitement ajustée à votre morphologie.',
    isCustomTailoring: true
  }
];
