
const items = [
    {pic:"https://images.pexels.com/photos/63764/pexels-photo-63764.jpeg?cs=srgb&dl=car-cars-lamborghini-aventador-63764.jpg&fm=jpg",title:"Lamborghini",desc:"Car"},
    {pic:"https://images.pexels.com/photos/244206/pexels-photo-244206.jpeg?cs=srgb&dl=lights-car-vehicle-244206.jpg&fm=jpg",title:"Audi",desc:"Car"},
    {pic:"https://images.pexels.com/photos/1335077/pexels-photo-1335077.jpeg?cs=srgb&dl=automobile-automotive-car-1335077.jpg&fm=jpg",title:"Benz",desc:"Car"},
    {pic:"https://images.pexels.com/photos/116675/pexels-photo-116675.jpeg?cs=srgb&dl=car-vehicle-luxury-116675.jpg&fm=jpg",title:"Range Rover",desc:"Car"},
];

const Cards = () => {
  return (
    <div>

<div className="row">
        { items.map((items)=>(
  <div className="col-sm-6">
    <div className="card">
      <div className="card-body">
         <img src={items.pic} className="card-img-top" alt="..."></img>
        <h5 className="card-title">{items.title}</h5>
        <p className="card-text">{items.desc}</p>
        <a href="#" className="btn btn-primary">BOOK A CAR</a>
      </div>
    </div>
  </div>  
       )) }
</div>

    </div>
  )
}
export default Cards;