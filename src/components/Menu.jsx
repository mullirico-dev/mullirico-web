import { useState, useRef } from 'react';
import { productOpened } from '../analytics';
import catalog from '../content/menu.json';

const sections = [
  {
    key: 'DRINKS',
    id: 'drinks',
    title: 'Drinks',
    groups: [
      ['coffee', 'Coffee', 'Latte'],
      ['tea', 'Matcha & tea', 'Strawberry Matcha Latte'],
      ['other-drinks', 'Refreshments', 'Strawberry Lemon Honey Fizz'],
    ],
  },
  {
    key: 'SANDWICHES',
    id: 'breadcraft',
    title: 'Breadcraft',
    groups: [
      ['sourdough-sandwiches', 'Sourdough melts', 'Grilled Cheese'],
      ['focaccia', 'Signature focaccia', 'Focaccia Tuna'],
    ],
  },
  {
    key: 'BAKERY',
    id: 'bakery',
    title: 'Bakery',
    groups: [
      ['desserts', 'Cakes & desserts', 'Banana Roll'],
      [
        'cinnamon-rolls',
        'Cinnamon rolls',
        'Sourdough Cinnamon Roll – Cream Cheese',
      ],
      ['sourdough-breads', 'Sourdough breads', 'Sourdough Bread'],
    ],
  },
];

const featureImages = ['Latte', 'Strawberry Cupcake'].flatMap((name) => {
  const product = catalog.find((item) => item.name === name);
  return product ? [product] : [];
});

function MenuPhoto({ product, featured = false }) {
  return (
    <figure
      className={featured ? 'menu-cover__photo' : 'menu-editorial__photo'}
    >
      <img
        src={product.image}
        alt=""
        width={product.width}
        height={product.height}
        loading={featured ? undefined : 'lazy'}
        decoding="async"
      />
      <figcaption>{product.name}</figcaption>
    </figure>
  );
}

export default function Menu() {
  const [selected, setSelected] = useState(null);
  const dialog = useRef(null);
  function showPhoto(product) {
    setSelected(product);
    dialog.current.showModal();
    productOpened(product);
  }
  return (
    <div className="public-menu">
      <section className="menu-cover" aria-labelledby="menu-title">
        <div className="menu-cover__copy">
          <h1 id="menu-title">Our menu</h1>
          <p>
            Espresso at the bar, sourdough from the oven, and something sweet
            from the pastry case.
          </p>
          <nav aria-label="Jump to a menu category" className="menu-cover__nav">
            {sections.map(({ id, title }) => (
              <a key={id} href={`#${id}`}>
                {title}
              </a>
            ))}
          </nav>
        </div>
        <div className="menu-cover__photos">
          {featureImages.map((product) => (
            <MenuPhoto key={product.name} product={product} featured />
          ))}
        </div>
      </section>

      <div className="menu-editorial">
        {sections.map(({ key, id, title, groups }) => (
          <section
            className="menu-editorial__section"
            id={id}
            key={key}
            aria-labelledby={`heading-${id}`}
          >
            <h2 id={`heading-${id}`}>{title}</h2>
            {groups.map(([group, label, featured]) => {
              const products = catalog.filter(
                (product) => product.section === key && product.group === group,
              );
              const photo =
                products.find(({ name }) => name === featured) ?? products[0];
              if (!photo) return null;
              return (
                <section
                  className="menu-editorial__shelf"
                  key={group}
                  aria-labelledby={`shelf-${group}`}
                >
                  <div className="menu-editorial__body">
                    <h3 id={`shelf-${group}`}>{label}</h3>
                    <ul className="menu-editorial__items" role="list">
                      {products.map((product) => (
                        <li key={product.name}>
                          <button
                            type="button"
                            aria-haspopup="dialog"
                            onClick={() => showPhoto(product)}
                          >
                            {product.name}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <MenuPhoto product={photo} />
                </section>
              );
            })}
          </section>
        ))}
      </div>

      <dialog
        className="menu-preview"
        ref={dialog}
        aria-label={selected?.name || 'Product photo'}
        onClose={() => setSelected(null)}
      >
        <form method="dialog">
          <button type="submit">Close</button>
        </form>
        {selected && (
          <figure>
            <img
              src={selected.image}
              alt={selected.name}
              width={selected.width}
              height={selected.height}
            />
            <figcaption>{selected.name}</figcaption>
          </figure>
        )}
      </dialog>
      <div className="menu-visit">
        <h2>Come by the café.</h2>
        <a className="button button--primary" href="/#visit">
          Plan a visit
        </a>
      </div>
    </div>
  );
}
