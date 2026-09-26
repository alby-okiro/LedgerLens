const product = [
    {title : 'Cabbage', isFruit: false, id: 1},
    {title : 'Mangoes', isFruit: true, id: 2},
    {title : 'Bananas', isFruit: true, id: 3},
    {title : 'Oranges', isFruit: true, id: 4},
    {title : 'Grapes', isFruit:  true,  id: 5},
];

export default function ProductPage () {
    const listItems = product.map(product =>
        <li key = {product.id} style = {{ color: product.isFruit ? 'darkblue' : 'darkcyan'}}>
            {product.title}
        </li>
    );

    return (
        <ul>{listItems}</ul>
    )

}