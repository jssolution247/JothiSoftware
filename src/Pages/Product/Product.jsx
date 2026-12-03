
import "./Product.css";
import Reveal from "../../components/Reveal/Reveal";

import {
  Megaphone,
  Users,
  ChartNoAxesColumnIncreasing,
  Bot,
  Hospital,
  GraduationCap,
} from "lucide-react";

const products = [
  {
    id: "01",
    icon: Megaphone,
    image: `${import.meta.env.BASE_URL}products/ai-marketing.png`,
    title: "AI Marketing Automation Platform",
    description:
      "A comprehensive platform that automates digital marketing activities using artificial intelligence to improve campaign efficiency and customer engagement.",
  },
  {
    id: "02",
    icon: Users,
    image: `${import.meta.env.BASE_URL}products/ai-crm.png`,
    title: "AI Lead Generation & CRM System",
    description:
      "An intelligent CRM solution that captures, qualifies, and manages leads while automating customer relationship workflows.",
  },
  {
    id: "03",
    icon: ChartNoAxesColumnIncreasing,
    image: `${import.meta.env.BASE_URL}products/ai-analytics.png`,
    title: "AI Business Analytics Dashboard",
    description:
      "A centralized business intelligence platform that transforms raw data into actionable insights through interactive dashboards and AI-powered analytics.",
  },
  {
    id: "04",
    icon: Bot,
    image: `${import.meta.env.BASE_URL}products/ai-assistant.png`,
    title: "AI-Powered Business Assistant",
    description:
      "An intelligent virtual business assistant that helps organizations manage daily operations, answer business queries, schedule tasks, generate reports, and provide decision support.",
  },
  {
    id: "05",
    icon: Hospital,
    image: `${import.meta.env.BASE_URL}products/ai-hms.png`,
    title: "AI HMS Pro",
    description:
      "A smart AI-powered Hospital Management System designed to simplify patient management, appointments, billing, pharmacy, and healthcare administration.",
  },
  {
    id: "06",
    icon: GraduationCap,
    image: `${import.meta.env.BASE_URL}products/ai-ims.png`,
    title: "AI IMS Pro",
    description:
      "An intelligent Institute Management System that automates academic, administrative, and student management processes through AI-powered technology.",
  },
];

function Products() {
  return (
    <Reveal direction="up">
      <section className="products-section">
        <div className="products-header">
          <h2>
            <span>OUR PRODUCTS</span>
          </h2>
        </div>

        <div className="products-grid">
          {products.map((product) => {
            const Icon = product.icon;

            return (
              <article
                className="product-card"
                key={product.id}
                data-number={product.id}
              >
                <div className="product-icon">
                  <Icon size={27} strokeWidth={1.8} />
                </div>

                <h3>{product.title}</h3>

                <p>{product.description}</p>
              </article>
            );
          })}
        </div>
      </section>
    </Reveal>
  );
}

export default Products;
