import {photos,img} from '../data/products';import {Img} from '../components/shared';
const parts=[['shop','Our story','The Golden Whisk started as a home kitchen that filled orders for neighbours and family celebrations. Word travelled, and the kitchen grew into a bakery and patisserie with the same habit of baking in small batches.'],
['bread','Mission and vision','Our mission is to make everyday moments a little sweeter with honest, fresh baking. We hope to be the first place families think of when there is something to celebrate.'],
['cake','Fresh ingredients','We use real butter, fresh cream, good chocolate and seasonal fruit. Perishables are bought often and in small quantities.'],
['croissant','Craftsmanship','Sourdough is left to ferment slowly, pastry is folded and rested with care, and every cake is finished by hand.'],
['macaron','Why customers choose us','Consistent quality, designs made around the occasion, and clear communication from first message to pickup.']];
export default()=><><section className="center"><h1>About The Golden Whisk</h1></section>{parts.map(([p,t,d])=><section className="split" key={t}><Img src={img(photos[p],900)} alt={t}/><div><h2>{t}</h2><p>{d}</p></div></section>)}</>;
