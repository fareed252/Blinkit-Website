let carddata=[

    {
        image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/24ea07e6-9dd7-4a48-a089-e8d025d06951.png',
        title:'Nandini Pouch Curd',
        qty:'415 g',
        price:'₹28',
        btn:'ADD'

},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/be666ef4-a87d-4ff7-8461-38f3a9682078.png',
        title:'Nandini Toned Milk',
        qty:'500 ml',
        price:'₹24',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/6032ea96-4ab2-44b4-8b46-f6bbf7cecfa7.png',
        title:'Amul Buffalo A2 Milk',
        qty:'1 ltr',
        price:'₹88',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/9cebd880-4569-4305-aeff-207c88236452.png',
        title:'Nandini Goodlife  Milk',
        qty:'500 ml',
        price:'₹35',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/8b6b5194-6eaa-4db2-9257-2d27ad931303.png',
        title:'Amul Gold Milk',
        qty:'1 ltr',
        price:'₹80',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/87c1c525-750e-475f-91d1-f155026ddaa1.png',
        title:' Lactose Free Milk',
        qty:'1 ltr',
        price:'₹120',
        btn:'ADD'
}
]
carddata.map((elem)=>{
    let{image,title,qty,price,btn}=elem
    let card=document.getElementById('main-card')
    console.log(elem);
    card.innerHTML+=  `<div class='card'>
     <img src=${image} alt="${title}">
    <h3>${title}</h3>
    <p>${qty}</p>
    <div class='span'>
    <span>${price}  </span>
    <button>${btn}</button>
    <div/>
    <div/>
`

})
let carddata1=[

    {
        image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/be140a9e-97ca-4277-9bbc-7846ba45ca33.png',
        title:'Granamma Kara Boondi',
        qty:'120 g',
        price:'₹63',
        btn:'ADD'

},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/c8c28980-62b8-44e1-b79e-e37bd998c810.png',
        title:'Town Bus Boondi',
        qty:'135 g',
        price:'₹55',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/b2e91a63-a155-4fd0-8498-7fe73bcb8f5d.png',
        title:'Haldiram Nagpur Boondi',
        qty:'200 g',
        price:'₹52',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/b4b1f230-c661-40e1-89e9-688bd23504ab.png',
        title:'Chheda Salted Boondi',
        qty:'170 g',
        price:'₹52',
        btn:'ADD'
}
,
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/ce3f581c-02cd-4fff-9480-58c6b26e7f41.png',
        title:'Chheda Masala Boondi',
        qty:'170 g',
        price:'₹52',
        btn:'ADD'
}
,
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/f1fc5b13-2bb2-4f08-9571-cafec1381fd1.png',
        title:'Bikano Boondi',
        qty:'170 g',
        price:'₹55',
        btn:'ADD'
}
]
carddata1.map((elem)=>{
    let{image,title,qty,price,btn}=elem
    let card=document.getElementById('main-card2')
    console.log(elem);
    card.innerHTML+=  `<div class='card'>
     <img src=${image} alt="${title}">
    <h3>${title}</h3>
    <p>${qty}</p>
    <div class='span'>
    <span>${price}  </span>
    <button>${btn}</button>
    <div/>
    <div/>
`

})

let carddata2=[

    {
        image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=270/da/cms-assets/cms/product/6f4bd423-1666-4d23-bf3d-db482be09608.png',
        title:'Red Bull Energy Drink',
        qty:'250 ml',
        price:'₹125',
        btn:'ADD'

},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/54fab895-d622-42a0-a976-3bfdffe99a36.png',
        title:'Monster Energy Drink',
        qty:'350 ml',
        price:'₹125',
        btn:'ADD'
},
{
    image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/rc-upload-1770356946958-82.png',
        title:'Kinley Packaged Water',
        qty:'1 ltr',
        price:'₹18',
        btn:'ADD'
},
  {
        image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/52e0560a-de7b-4d27-b57a-c6bcf22945ec.png',
        title:'Bisleri Packaged Water',
        qty:'5 ltr',
        price:'₹68',
        btn:'ADD'

},
  {
        image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/2faf253a-7e5b-4d53-9774-350add8d50b5.png',
        title:'Bisleri Packaged Water (1 l)',
        qty:'1 ltr',
        price:'₹17',
        btn:'ADD'

},
  {
        image:'https://cdn.grofers.com/cdn-cgi/image/f=auto,fit=scale-down,q=70,metadata=none,w=540/da/cms-assets/cms/product/b343c33b-9443-4455-970c-000f8d84608e.png',
        title:'Aquafina Packaged Water',
        qty:'1 ltr',
        price:'₹18',
        btn:'ADD'

},
]
 carddata2.map((elem)=>{
    let{image,title,qty,price,btn}=elem
    let card=document.getElementById('main-card3')
    console.log(elem);
    card.innerHTML+=  `<div class='card'>
     <img src=${image} alt="${title}">
    <h3>${title}</h3>
    <p>${qty}</p>
    <div class='span'>
    <span>${price}  </span>
    <button>${btn}</button>
    <div/>
    <div/>
`

})