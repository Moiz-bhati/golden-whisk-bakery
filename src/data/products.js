
export const img = (id, w = 700) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const photos = {
  cake: '1565958011703-44f9829ba187',
  choc: '1578985545062-69928b1d9587',
  party: '1464349095431-e9a21285b5f3',
  croissant: '1555507036-ab1f4038808a',
  cup: '1576618148400-f54bed99fcfd',
  cup2: '1614707267537-b85aaf00c4b7',
  cookie: '1499636136210-6f4ee915583e',
  cookie2: '1558961363-fa8fdf82db35',
  bread: '1509440159596-0249088772ff',
  loaf: '1549931319-a545dcf3bc73',
  macaron: '1569864358642-9d1684040f43',
  roll: '1509365465985-25d11c17e812',
  shop: '1517433670267-08bbd4be890f'
};

export const categories = [
  'Cakes',
  'Cupcakes',
  'Pastries',
  'Cookies',
  'Bread'
];

const rawProducts = [
  ['Strawberry Celebration Cake', 'Cakes', 3200, 'cake', 'Vanilla sponge, fresh cream and strawberries. 2 lb.'],
  ['Belgian Chocolate Cake', 'Cakes', 3500, 'choc', 'Dark chocolate layers with silky ganache. 2 lb.'],
  ['Butter Croissant', 'Pastries', 350, 'croissant', 'Flaky, golden layers folded with real butter.'],
  ['Vanilla Bean Cupcakes', 'Cupcakes', 1200, 'cup', 'Box of 6 with vanilla buttercream.'],
  ['Chocolate Chip Cookies', 'Cookies', 850, 'cookie', 'Half a dozen, crisp edges and soft centres.'],
  ['Country Sourdough', 'Bread', 750, 'bread', 'Slow-fermented with a crackling crust.'],
  ['French Macarons', 'Pastries', 1800, 'macaron', 'Eight assorted almond macarons.'],
  ['Cinnamon Rolls', 'Pastries', 1100, 'roll', 'Box of 4 with cream cheese glaze.'],
  ['Birthday Sprinkle Cake', 'Cakes', 2900, 'party', 'Soft sponge dressed for a party. 2 lb.'],
  ['Chocolate Fudge Cupcakes', 'Cupcakes', 1350, 'cup2', 'Box of 6 with fudge frosting.'],
  ['Butter Cookie Tin', 'Cookies', 950, 'cookie2', 'A crumbly assortment for chai time.'],
  ['Rustic Farmhouse Loaf', 'Bread', 550, 'loaf', 'A hearty everyday loaf, baked each morning.'],
  ['Butter Cookie Tin', 'Cookies', 950, 'cookie2', 'A crumbly assortment for chai time.'],
  ['Rustic Farmhouse Loaf', 'Bread', 550, 'loaf', 'A hearty everyday loaf, baked each morning.']
];
rawProducts.forEach((product, index) => {
  if (!Array.isArray(product) || product.length !== 5) {
    console.error('Invalid product at index:', index, product);
  }
});
export const products = rawProducts.map(
  ([name, category, price, photo, desc], i) => ({
    id: i + 1,
    name,
    category,
    price,
    desc,
    image: img(photos[photo])
  })
);
