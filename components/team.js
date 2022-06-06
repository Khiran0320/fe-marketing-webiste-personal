import Image from "next/image";

export default function Team() {
  return (
    <section className="container py-5 my-md-3 my-lg-5">
      <h2 className="h1 text-center pt-1 pb-3 mb-3 mb-lg-4">Our Leadership</h2>
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-4 g-4">
        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <Image width="254" height="265" layout="responsive" src="https://pbs.twimg.com/profile_images/1044127775924326400/jyU0pCM4_400x400.jpg" className="rounded-3" alt="Jenny Wilson" />
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-twitter btn-sm bg-white">
                    <i className="bx bxl-twitter"></i>
                  </a>
                </div> */}
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Bundeep Singh Rangar</h3>
              <p className="fs-sm mb-0">CEO</p>
            </div>
          </div>
        </div>

        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <Image width="254" height="265" layout="responsive" src="https://static.tildacdn.com/tild3562-6139-4837-a433-323133383963/Martin_Graham_team_m.jpg" className="rounded-3" alt="Ralph Edwards" />
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white me-2">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-twitter btn-sm bg-white">
                    <i className="bx bxl-twitter"></i>
                  </a>
                </div> */}
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Martin Graham</h3>
              <p className="fs-sm mb-0">Chairman </p>
            </div>
          </div>
        </div>

        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <Image width="254" height="265" layout="responsive" src="https://media-exp1.licdn.com/dms/image/C4E03AQHzXbgYRLTFCg/profile-displayphoto-shrink_800_800/0/1559559406633?e=1660176000&v=beta&t=nXx_txrzaZlGGqspOTeWXJeGeXWpetROq1wNZQWpBpQ" className="rounded-3" alt="Cameron Williamson" />
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-dribbble btn-sm bg-white me-2">
                    <i className="bx bxl-dribbble"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                </div> */}
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Michael Coletta</h3>
              <p className="fs-sm mb-0">CSO</p>
            </div>
          </div>
        </div>

        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <Image width="254" height="265" layout="responsive" src="https://media-exp1.licdn.com/dms/image/C4D03AQFEjQ9aIFHFsw/profile-displayphoto-shrink_800_800/0/1590520404711?e=1660176000&v=beta&t=DMZQyX6BDhPPRYUEDSfnDZuoo46HXu-5Rabuh27dUbs" className="rounded-3" alt="Jerome Bell" />
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-twitter btn-sm bg-white me-2">
                    <i className="bx bxl-twitter"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-linkedin btn-sm bg-white">
                    <i className="bx bxl-linkedin"></i>
                  </a>
                </div> */}
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Cheryl Kong</h3>
              <p className="fs-sm mb-0">CFO</p>
            </div>
          </div>
        </div>

        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <Image width="254" height="265" layout="responsive" src="https://mma.prnewswire.com/media/1762187/Fineqia_International_Inc__Nirosh_Wijewardene_Joins_Fineqia_as_H.jpg?p=publish" className="rounded-3" alt="Marvin McKinney" />
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
                {/* <div className="position-relative d-flex zindex-2">
                  <a href="#" className="btn btn-icon btn-secondary btn-facebook btn-sm bg-white me-2">
                    <i className="bx bxl-facebook"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-behance btn-sm bg-white me-2">
                    <i className="bx bxl-behance"></i>
                  </a>
                  <a href="#" className="btn btn-icon btn-secondary btn-dribbble btn-sm bg-white">
                    <i className="bx bxl-dribbble"></i>
                  </a>
                </div> */}
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Nirosh Wijewardene</h3>
              <p className="fs-sm mb-0">Global Distribution</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
