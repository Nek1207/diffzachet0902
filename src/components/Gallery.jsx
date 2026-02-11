import g1 from "./../assets/img/gallery1.jpg";
import g2 from "./../assets/img/gallery2.png";
import g3 from "./../assets/img/gallery3.png";
import g4 from "./../assets/img/gallery4.jpg";
import g5 from "./../assets/img/gallery5.jpg";
import g6 from "./../assets/img/gallery6.png";

const g = [g1, g2, g3, g4, g5, g6];

const Gallery = () => {
    return (
       <section className="gallery">
            <div className="gallery__grid">
                {g.map((element) => {
                    return <img src={element} />
                })}
                
            </div>
        </section> 
    );
}
 
export default Gallery;