import React from "react";

interface TabSectionProps {
  id: string;
  title: string;
  subtitle: string;
}

const TabSection: React.FC<TabSectionProps> = ({ id, title, subtitle }) => {
  return (
    <section className="et-slide" id={id}>
      <h1>{title}</h1>
      <h3>{subtitle}</h3>
    </section>
  );
};

export default TabSection;
