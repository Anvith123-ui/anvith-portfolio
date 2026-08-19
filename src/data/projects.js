import intellifix from "../assets/intellifix.png";
import weatherETL from "../assets/weather-etl.png";
import brainTumor from "../assets/hero.png";

export const projects = [
  {
    number: "01",
    title: "Weather ETL Pipeline",
    category: "DATA ENGINEERING",

    description:
      "Built an automated system to collect real-time weather data for multiple cities, process and validate it, and store it in a database for analysis. Benefits include automated weather-data collection and processing, improved data quality through cleaning and validation, reduced manual effort, real-time monitoring and historical analysis, and a scalable foundation for data-driven decision-making.",

    technologies: [
      "Python",
      "Apache Airflow",
      "ETL",
      "PostgreSQL",
      "REST APIs",
      "Docker"
    ],

    image: weatherETL,

    github:
      "https://github.com/Anvith123-u/weather-etl-pipeline"
  },

  {
    number: "02",
    title: "IntelliFix",
    category: "AI + FULL STACK",

    description:
      "Developed an intelligent complaint management platform that allows users to register issues while automatically prioritizing complaints based on severity and impact. Provided administrators with analytics and tracking features to monitor complaint status, resolution progress, and overall service performance.",

    technologies: [
      "Python",
      "Django",
      "React",
      "AI/ML",
      "SQL"
    ],

    image: intellifix,

    github:
      "https://github.com/Anvith123-u/fixit-issue-resolving-portal"
  },

  {
    number: "03",
    title: "Brain Tumor Detection using CNN",
    category: "DEEP LEARNING",

    description:
      "Developed an AI-based system to classify MRI brain scans as tumor or non-tumor using deep learning, helping improve diagnostic support. Prepared and processed medical image data, trained the model, and evaluated its performance to achieve accurate classification results.",

    technologies: [
      "Python",
      "TensorFlow",
      "Keras",
      "CNN",
      "Pandas"
    ],

    image: brainTumor,

    github:
      "https://github.com/Anvith123-u/brain-tumor-detection-"
  }
];