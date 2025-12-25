function App() {
  return (
    <div>
      <header className="container">
        <div className="logo">
          <img src="./images/header-logo.svg" alt="Logo"></img>
        </div>
        <ul>
          <li>Home</li>
          <li>Contact</li>
        </ul>
      </header>
      <main>
        <section className="section1">
          <h1>This is Velocity</h1>
          <div className="two-btns">
            <button>sign up</button>
            <button>Learn more</button>
          </div>
        </section>
        <section className="section2 container">
          <h2>what we do</h2>
          <p>This is some text inside of a div block.</p>
          <div className="elements">
            <div className="element">
              <img src="./images/section2-img1.png" alt="image"></img>
              <h3>Graphic Design</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Suspendisse varius enim in eros elementum tristique.
              </p>
            </div>
            <div className="element">
              <img src="./images/section2-img2.png" alt="image"></img>
              <h3>Awesome code</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Suspendisse varius enim in eros elementum tristique.
              </p>
            </div>
            <div className="element">
              <img src="./images/section2-img3.png" alt="image"></img>
              <h3>free template</h3>
              <p>
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                Suspendisse varius enim in eros elementum tristique.
              </p>
            </div>
          </div>
        </section>
        <section className="section3">
          <div className="section3-wrapper container">
            <h3>services</h3>
            <p>This is some text inside of a div block.</p>
            <div className="two-services">
              <div className="services">
                <img src="./images/section3-img1.png" alt="image"></img>
                <div className="services-title">
                  <span>SERVICES one</span>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius enim in eros elementum tristique.Lorem
                    ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius.
                  </p>
                  <button>Learn more</button>
                </div>
              </div>
              <div className="services">
                <img src="./images/section3-img2.png" alt="image"></img>
                <div className="services-title">
                  <span>SERVICES TWO</span>
                  <p>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius enim in eros elementum tristique.Lorem
                    ipsum dolor sit amet, consectetur adipiscing elit.
                    Suspendisse varius.
                  </p>
                  <button>Learn more</button>
                </div>
              </div>
            </div>
          </div>
        </section>
        <section className="section4 container">
          <h3>Tab Section</h3>
          <p>This is some text inside of a div block.</p>
          <div className="tab-btns">
            <button>Tab Button 1</button>
            <button>Tab Button 2</button>
            <button>Tab Button 3</button>
          </div>
          <img src="./images/section4-img.png" alt="image"></img>
          <div className="title-here">
            <h3>Some Title Here</h3>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique.
            </p>
            <p>
              Duis cursus, mi quis viverra ornare, eros dolor interdum nulla, ut
              commodo diam libero vitae erat.
            </p>
            <p>
              Aenean faucibus nibh et justo cursus id rutrum lorem imperdiet.
              Nunc ut sem vitae risus tristique posuere.
            </p>
          </div>
        </section>
        <section className="section5 container">
          <div className="about">
            <span>about velocity</span>
            <p>
              Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              Suspendisse varius enim in eros elementum tristique. Duis cursus,
              mi quis viverra ornare, eros dolor interdum nulla, ut commodo diam
              libero vitae erat.
            </p>
          </div>
          <div className="useful">
            <span>useful links</span>
            <p>Phasellus gravida semper nisi</p>
            <p>Suspendisse nisl elit</p>
            <p>Dellentesque habitant morbi</p>
            <p>Etiam sollicitudin ipsum</p>
          </div>
          <div className="social">
            <span>social</span>
            <div>
              <img src="./images/twitter.svg" alt="twitter"></img>
              <p>Twitter</p>
            </div>
            <div>
              <img src="./images/facebook.svg" alt="twitter"></img>
              <p>Facebook</p>
            </div>
            <div>
              <img src="./images/pinterest.svg" alt="twitter"></img>
              <p>Pinterest</p>
            </div>
            <div>
              <img src="./images/google.svg" alt="twitter"></img>
              <p>Google</p>
            </div>
            <div>
              <img src="./images/web-flow.svg" alt="twitter"></img>
              <p>Webflow</p>
            </div>
          </div>
        </section>
      </main>
      <footer>
        <p>Copyright Velocity Inc. Made in Webflow.</p>
      </footer>
    </div>
  );
}
export default App;
