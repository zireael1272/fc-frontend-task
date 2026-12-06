import React from 'react';
import styles from './component.module.scss';

const Component = () => {
  const features = [
    {
      icon: 'fa-handshake',
      title: 'Consultant Led',
      description: 'Work one-on-one with a Atom branding consultant.',
    },
    {
      icon: 'fa-users',
      title: 'Crowd Powered',
      description:
        'Work with our top rated Creatives and receive a huge breadth of ideas.',
    },
    {
      icon: 'fa-chart-pie',
      title: 'Trademark Reports',
      description:
        'Comprehensive trademark screening on your shortlisted names.',
    },
    {
      icon: 'fa-bullhorn',
      title: 'Audience Testing',
      description:
        'Get rapid feedback from real people on your shortlist of business names.',
    },
  ];

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>Like A Naming Agency. But Better</h2>

      <p className={styles.subtitle}>
        With Atom's managed contests, leverage our team's naming expertise and
        our pool of 300K+ naming experts. Our hybrid-solution partners you with
        a trained Atom branding consultant who will guide your crowdsourcing
        process step-by-step to get the best results possible.
      </p>

      <div className={styles.features}>
        {features.map((item, index) => (
          <div className={styles.item} key={index}>
            <div className={styles.icon}>
              <i className={`fas ${item.icon}`}></i>
            </div>

            <h3 className={styles.itemTitle}>{item.title}</h3>

            <p className={styles.description}>{item.description}</p>
          </div>
        ))}
      </div>

      <button className={styles.button}>Learn More</button>
    </section>
  );
};

export default Component;
