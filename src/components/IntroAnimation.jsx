import { useEffect, useState } from 'react';
import '../styles/IntroAnimation.css';

function IntroAnimation() {
  const [visible, setVisible] = useState(true);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const closeTimer = setTimeout(() => {
      setClosing(true);
    }, 1800);

    const removeTimer = setTimeout(() => {
      setVisible(false);
    }, 2400);

    return () => {
      clearTimeout(closeTimer);
      clearTimeout(removeTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div className={`intro-screen ${closing ? 'intro-closing' : ''}`}>
      <div className="intro-content">

        <div className="intro-logo">
          <img
            src="/images/logo.jpeg"
            alt="Antarang Art Studio Logo"
          />
        </div>

        <h1>ANTARANG ART STUDIO</h1>

        <p>WHERE ART COMES TO LIFE</p>

        <div className="intro-loader">
          <span></span>
        </div>

      </div>
    </div>
  );
}

export default IntroAnimation;
