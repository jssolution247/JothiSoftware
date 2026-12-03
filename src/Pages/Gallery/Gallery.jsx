
import image1 from "../../assets/events/mou-exchange-1.jpeg";
import image2 from "../../assets/events/mou-exchange-2.jpeg";
import Reveal from "../../components/Reveal/Reveal";

import "./Gallery.css";

function Gallery() {
  const events = [
    {
      image: image1,
      title: "MoU Exchange Ceremony",
      description:
        "Association between Marudhar Kesari Jain College for Women and Jothi Software Solutions, Ambur.",
    },
    {
      image: image2,
      title: "Academic Collaboration",
      description:
        "A special occasion celebrating the collaboration between the college and Jothi Software Solutions.",
    },
  ];

  return (
    <section className="gallery-page">
      <Reveal direction="up">
      <div className="gallery-header">
        <span className="gallery-tag">OUR EVENTS</span>
        <h1>Events & Gallery</h1>
        <p>
          Explore the events, collaborations and memorable moments
          of Jothi Software Solutions.
        </p>
      </div>

      <div className="gallery-container">
        {events.map((event, index) => (
          <div className="gallery-card" key={index}>
            <div className="gallery-image">
              <img src={event.image} alt={event.title} />
            </div>

            <div className="gallery-content">
              <h2>{event.title}</h2>
              <p>{event.description}</p>
            </div>
          </div>
        ))}
      </div>
      </Reveal>
    </section>
  );
}

export default Gallery;
