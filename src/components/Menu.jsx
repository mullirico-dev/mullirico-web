import catalog from '../content/menu.json';

const sections = [
  {
    key: 'DRINKS',
    id: 'menu-drinks',
    title: 'Drinks',
    groups: [
      ['coffee', 'Coffee'],
      ['tea', 'Matcha & tea'],
      ['other-drinks', 'Refreshments'],
    ],
  },
  {
    key: 'SANDWICHES',
    id: 'menu-breadcraft',
    title: 'Breadcraft',
    groups: [
      ['sourdough-sandwiches', 'Sourdough melts'],
      ['focaccia', 'Signature focaccia'],
    ],
  },
  {
    key: 'BAKERY',
    id: 'menu-bakery',
    title: 'Bakery',
    groups: [
      ['desserts', 'Cakes & desserts'],
      ['cinnamon-rolls', 'Cinnamon rolls'],
      ['sourdough-breads', 'Sourdough breads'],
    ],
  },
];

export default function Menu() {
  return (
    <section className="shop-menu" id="menu" aria-labelledby="menu-title">
      <div className="shop-menu__intro">
        <h2 className="chapter__title" id="menu-title">
          Our menu
        </h2>
        <p>See what we pour, bake, and make in our Cypress café.</p>
        <nav aria-label="Menu categories" className="shop-menu__nav">
          {sections.map(({ id, title }) => (
            <a key={id} href={`#${id}`}>
              {title}
            </a>
          ))}
        </nav>
      </div>
      <div className="shop-menu__sections">
        {sections.map(({ key, id, title, groups }) => (
          <section className="menu-section" key={key} aria-labelledby={id}>
            <h3 id={id}>{title}</h3>
            {groups.map(([group, label]) => (
              <div className="menu-shelf" key={group}>
                <h4>{label}</h4>
                <ul className="menu-shelf__products" role="list">
                  {catalog
                    .filter(
                      (product) =>
                        product.section === key && product.group === group,
                    )
                    .map(({ name, image, width, height }) => (
                      <li className="menu-product" key={name}>
                        <div className="menu-product__photo">
                          <img
                            src={image}
                            alt=""
                            width={width}
                            height={height}
                            loading="lazy"
                            decoding="async"
                          />
                        </div>
                        <span>{name}</span>
                      </li>
                    ))}
                </ul>
              </div>
            ))}
          </section>
        ))}
      </div>
    </section>
  );
}
