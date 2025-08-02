const products = [
  {
    id: '01',
    name: 'Juguetes Varios',
    description: 'Juguetes divertidos y coloridos ideal para niños, ayuda a estimular la creatividad y el aprendizaje.',
    price: 500,
    stock: 15,
    category: 'nuevos',
    img: '../logo-shop3.png'
  },
  {
    id: '02',
    name: 'Buzo Canguro',
    description: 'Buzo negro cómoda de algodón de alta calidad, perfecta para uso diario y actividades al aire libre.',
    price: 800,
    stock: 19,
    category: 'ofertas',
    img: '../logo-shop4.png'
  },
  {
    id: '03',
    name: 'Remera Moderna',
    description: 'Remera moderna con diseño exclusivo, ideal para combinar con cualquier estilo casual.',
    price: 5000,
    stock: 9,
    category: 'mas vendidos',
    img: '../logo-shop5.png'
  },
  {
    id: '04',
    name: 'Juguetes Niños',
    description: 'Pack de varios juguetes interactivos que ofrecen diversión y aprendizaje para niños de todas las edades.',
    price: 515000,
    stock: 59,
    category: 'mas vendidos',
    img: '../logo-shop6.png'
  },
  {
    id: '05',
    name: 'Remera Básica',
    description: 'Remera de algodón suave disponible en varios colores, perfecta para uso diario.',
    price: 1200,
    stock: 25,
    category: 'nuevos',
    img: '../logo-shop7.png'
  },
  {
    id: '06',
    name: 'Juguete Educativo',
    description: 'Juguete interactivo para estimular el aprendizaje de los más pequeños.',
    price: 1500,
    stock: 30,
    category: 'ofertas',
    img: '../logo-shop8.png'
  },
  {
    id: '07',
    name: 'Campera Deportiva',
    description: 'Campera liviana y resistente al viento, ideal para actividades al aire libre.',
    price: 4500,
    stock: 12,
    category: 'mas vendidos',
    img: '../logo-shop9.png'
  },
  {
    id: '08',
    name: 'Pantalón Casual',
    description: 'Pantalón cómodo de tela suave, perfecto para combinar con remeras y buzos.',
    price: 3500,
    stock: 18,
    category: 'nuevos',
    img: '../logo-shop10.png'
  },
  {
    id: '09',
    name: 'Juguete de Construcción',
    description: 'Set de bloques para armar diferentes figuras y estimular la creatividad infantil.',
    price: 2200,
    stock: 20,
    category: 'mas vendidos',
    img: '../logo-shop11.png'
  },
  {
    id: '10',
    name: 'Remera Estampada',
    description: 'Remera con estampado original y tela de alta calidad, ideal para el verano.',
    price: 1800,
    stock: 14,
    category: 'ofertas',
    img: '../logo-shop12.png'
  },
  {
    id: '11',
    name: 'Gorra Ajustable',
    description: 'Gorra casual con ajuste trasero, cómoda y perfecta para proteger del sol.',
    price: 900,
    stock: 40,
    category: 'nuevos',
    img: '../logo-shop13.png'
  },
  {
    id: '12',
    name: 'Juguete Musical',
    description: 'Juguete que emite sonidos y melodías para estimular los sentidos de los niños.',
    price: 2600,
    stock: 22,
    category: 'ofertas',
    img: '../logo-shop14.png'
  },
];




//crear una promesa que retorne el array de productos


export const getProducts = () => {
    let error = false
    return new Promise ((resolve, reject)=>{
        setTimeout(()=>{
           if(error){
            reject('Hubo un error, intente mas tarde')
           }else{
             resolve(products)
           }
        },2000)
    })
}

export const getOneProduct = (id) => {
    return new Promise ((resolve)=>{
        setTimeout(()=>{
            //buscan el prod con el id que se recibe del parametro
            let oneProduct = products.find((prod)=> prod.id === id)
            //lo devolvemos
            resolve(oneProduct)
        },2000)
    })
}   