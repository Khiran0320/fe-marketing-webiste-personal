/* eslint-disable jsx-a11y/alt-text */
/* eslint-disable @next/next/no-img-element */
export default function Team() {
  return (
    <section className="container py-5 my-md-3 my-lg-5">
      <div className="row row-cols-1 row-cols-sm-2 row-cols-md-3 row-cols-lg-3 g-4">
        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <img src="/assets/team/bundeep.png" className="rounded-3 team-avatar-image" />
              <div className="extra-hover">
                <p>hover info</p>
              </div>
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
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
              <img src="/assets/team/martin.png" className="rounded-3 team-avatar-image" />
              <div className="extra-hover">
                <p>hover info</p>
              </div>
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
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
              <img src="/assets/team/michael.png" className="rounded-3 team-avatar-image" />
              <div className="extra-hover">
                <p>hover info</p>
              </div>
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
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
              <img src="https://media-exp1.licdn.com/dms/image/C4D03AQEFmMQ7T8uFCA/profile-displayphoto-shrink_800_800/0/1538572736274?e=1668038400&v=beta&t=rg0g-wa8MbPd-MzuGf6MIegnJgzPXENY8yOQYL8u6vI" className="rounded-3 team-avatar-image" />
              <div className="extra-hover">
                <p>hover info</p>
              </div>
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Steve McCann</h3>
              <p className="fs-sm mb-0">Interim CFO</p>
            </div>
          </div>
        </div>

        {/* Member */}
        <div className="col">
          <div className="card card-hover border-0 bg-transparent">
            <div className="position-relative">
              <img src="/assets/team/nirosh.png" className="rounded-3 team-avatar-image" />
              <div className="extra-hover">
                <p>hover info</p>
              </div>
              <div className="card-img-overlay d-flex flex-column align-items-center justify-content-center rounded-3">
                <span className="position-absolute top-0 start-0 w-100 h-100 bg-dark opacity-25 rounded-3"></span>
              </div>
            </div>
            <div className="card-body text-center p-3">
              <h3 className="fs-lg fw-semibold pt-1 mb-2">Nirosh Wijewardene</h3>
              <p className="fs-sm mb-0">Global Head of Distribution</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
