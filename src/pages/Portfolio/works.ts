export interface Work {
  src: string;
  alt: string;
  title: string;
  detail: string;
  /** Landscape photos that need room: two columns everywhere, or only on small screens */
  wide?: 'always' | 'small-screens';
  /** Which part to keep when the tile crops the photo (CSS object-position); centered by default */
  focus?: string;
}

/** Three photos under the menu, with the page's main heading over the center one */
export interface Banner {
  src: string;
  alt: string;
  title: string;
  sides: [Work, Work];
}

/** One row of the zig-zag: photo on one side, text on the other */
export interface Kind {
  term: string;
  text: string;
  src: string;
  alt: string;
}

export interface Category {
  slug: string;
  label: string;
  blurb?: string;
  banner?: Banner;
  works?: Work[];
  /** Zig-zag of photos and text shown under the blurb */
  kinds?: Kind[];
  /** Set to true to take the page and its menu link off the site without deleting it */
  hidden?: boolean;
}

const g = (file: string) => `/assets/portfolio/gallery/${file}.jpg`;

const work = (file: string, title: string, alt: string, detail = 'Glazed stoneware'): Work => ({
  src: g(file),
  alt,
  title,
  detail,
});

const SAGE_FLOWER_MOSS = work('sage-flower-moss', 'Sage with Flower',
  'A red-faced salamander sage in a polka-dot robe and swirled hat, holding a flower on a mossy stump');
const RED_SAGE_CONGREGATION = work('red-sage-congregation', 'Red Sage and Friends',
  'A tall green-faced sage in a red robe with diamonds, surrounded by nine tiny sages on a leafy bank');
const SAGE_TRIO = work('sage-trio', 'Three Sages',
  'Three small salamander sages in blue, plum and pink robes standing on moss');
const TALL_STAR_SAGE = work('tall-star-sage', 'Tall Star Sage',
  'A tall salamander sage in a lavender robe with gold stars, standing in a bed of tiny leaves');
const PANGOLIN_AND_NEWT: Work = {
  ...work('pangolin-and-newt', 'Pangolin & Newt',
    'A ceramic pangolin beside a tiny newt sage on a lichen-covered rock'),
  wide: 'always',
};
const THREE_CATS: Work = {
  ...work('three-cats', 'Three Cats',
    'Three ceramic cats, ginger, black and white, each wearing a collar with a red heart'),
  wide: 'small-screens',
};
const TABBY_CAT = work('tabby-cat', 'Tabby Cat',
  'A grey striped ceramic cat curled up, wearing a purple collar with a red heart');
const RACCOON_SAGE = work('raccoon-sage', 'Raccoon Sage',
  'A ceramic raccoon in a lime-green starry robe and tall hat, holding a heart');
const MOUSE_ON_CHEESE = work('mouse-on-cheese', 'Mouse on Cheese',
  'A tiny grey ceramic mouse sitting on a round of pink cheese');
const MOUSE_WITH_FLOWER = work('mouse-with-flower', 'Mouse with Flower',
  'A grey ceramic mouse with pink ears holding a large red flower');
const MOUSE_PAIR = work('mouse-pair', 'Mouse Pair',
  'Two ceramic mice in blue and pink robes, one holding a tulip and one a butterfly');
const MOUSE_TRIO = work('mouse-trio', 'Mouse Trio',
  'Three small grey ceramic mice holding hearts');
const DUCK_PAIR = work('duck-pair', 'Duck Pair',
  'Two ceramic ducks wearing regal collars, side by side');
const GOOSE_FAMILY = work('goose-family', 'Goose Family',
  'Two white ceramic geese in regal collars with three yellow goslings');
const GOOSE_RING_DISH = work('goose-ring-dish', 'Goose Ring Dish',
  'A scalloped green ring dish with a little goose in the middle and rings resting on it');
const TOAD_WITH_BABIES = work('toad-with-babies', 'Toad with Babies',
  'A cream ceramic toad with a heap of tiny colorful babies piled on its back');
const SPECKLED_TOAD_PLAQUE = work('speckled-toad-plaque', 'Speckled Toad',
  'A flat cream toad speckled with blue and orange, its back covered in a mass of tiny cream babies');
const GREEN_TOAD_PLAQUE = work('green-toad-plaque', 'Green Toad',
  'A flat green toad with a mass of tiny pink babies covering its back');
const BLUE_TOAD_SIDE = work('blue-toad-side', 'Blue Toad, Side View',
  'Side view of the cream toad with its back of tiny blue babies');

const MARKET_DISPLAY: Work = {
  ...work('market-display', 'Market Display',
    'A market display of tiny ceramic sages and geese on moss, with a hand-painted Tulsi and Friends sign'),
  // Only 1066px wide: keep it to a single tile so it stays sharp
  focus: 'left',
};

const SAGES_BANNER: Banner = {
  src: '/assets/portfolio/sage-gathering.jpg',
  alt: 'A crowd of glazed ceramic salamander sages in tall hats and painted robes',
  title: 'Meet the Salamander Sages',
  sides: [RED_SAGE_CONGREGATION, SAGE_TRIO],
};

/** Home page grid. With the wide pangolin this fills 3 x 4 on desktop, and full rows of two on phones */
export const FEATURED_WORKS: Work[] = [
  RED_SAGE_CONGREGATION,
  GOOSE_FAMILY,
  GREEN_TOAD_PLAQUE,
  SAGE_FLOWER_MOSS,
  MOUSE_PAIR,
  { ...THREE_CATS, wide: undefined },
  TALL_STAR_SAGE,
  RACCOON_SAGE,
  SAGE_TRIO,
  MARKET_DISPLAY,
  PANGOLIN_AND_NEWT,
];

const ALL_CATEGORIES: Category[] = [
  {
    slug: 'salamander-sages',
    label: 'Salamander Sages',
    banner: SAGES_BANNER,
    blurb:
      'Small wizard protectors in tall hats and hand-painted robes, each inspired by a real creature. ' +
      'They come in three kinds, and they look best together.',
    kinds: [
      {
        term: 'Lizard',
        src: '/assets/portfolio/kind-lizard.jpg',
        alt: 'A small green lizard sage in a striped hat and pink robe, tail curled round, standing on moss',
        text: 'Inspired by the anole, a nimble dancer of leaps, balances and head-bobs, springing between leaves and twigs.',
      },
      {
        term: 'Newt',
        src: '/assets/portfolio/kind-newt.jpg',
        alt: 'A small red newt sage in a pale hat and blue-spotted robe, tail curled round, among tiny leaves',
        text: 'Inspired by the Eastern newt, born in the water, emerging onto land, and finally returning home to the water.',
      },
      {
        term: 'Bearded Dragon',
        src: '/assets/portfolio/kind-bearded-dragon.jpg',
        alt: 'Two bearded dragon sages, one in a green starry robe and a smaller one in pink with blue hearts, on a mossy log',
        text: 'Inspired by the bearded dragon, an affable creature known for its beautiful beard and sweet disposition.',
      },
    ],
  },
  {
    slug: 'regal-creatures',
    label: 'Regal Creatures',
    blurb:
      'The sages wanted to open up the coven, so the regal creatures were born. Some wear regal collars, some ' +
      'carry flowers, but all have a sweetness and an earnest aura, radiating their own special type of ' +
      'protective presence.',
    // Both wide photos sit mid-list so every row fills, at three across and at two
    works: [
      GOOSE_FAMILY,
      MOUSE_PAIR,
      RACCOON_SAGE,
      DUCK_PAIR,
      { ...THREE_CATS, wide: 'always' },
      PANGOLIN_AND_NEWT,
      TABBY_CAT,
      MOUSE_WITH_FLOWER,
      MOUSE_TRIO,
      MOUSE_ON_CHEESE,
    ],
  },
  {
    slug: 'toads',
    label: 'Surinam Toads',
    blurb:
      'I find the Surinam toad an incredible creation of nature, even if it might be hard to look at. ' +
      "It's amazing to me how the mother carries up to a hundred babies on her back. Sculpting one feels like " +
      'making the ultimate monument to motherhood. Shaping these little heads and arms over and over again is ' +
      'soothing, and there is a beautiful result at the end.',
    works: [GREEN_TOAD_PLAQUE, TOAD_WITH_BABIES, SPECKLED_TOAD_PLAQUE, BLUE_TOAD_SIDE],
  },
  {
    slug: 'ring-dishes',
    label: 'Ring Dishes',
    hidden: true,
    works: [GOOSE_RING_DISH],
  },
];

export const CATEGORIES = ALL_CATEGORIES.filter(category => !category.hidden);

export const categoryPath = (slug: string) => `/work/${slug}`;
