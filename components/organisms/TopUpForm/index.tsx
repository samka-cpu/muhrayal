export default function TopUpForm() {
  return (
    <form action="./checkout.html" method="POST">
      <div className="pt-md-50 pb-50 pt-30">
        <div className="pb-50">
          <label htmlFor="ID" className="form-label text-lg fw-medium color-palette-1 mb-10">Verify ID</label>
          <input type="text" className="form-control rounded-pill text-lg" id="ID" name="ID" aria-describedby="verifyID" placeholder="Enter your ID" />
        </div>
        
        <div className="pt-50 pb-md-50 pb-30 pt-20 pb-20">
          <p className="text-lg fw-medium color-palette-1 mb-10 mb-0">Nominal Top Up</p>
          <div className="row justify-content-between">
            {/* Top Up 1 - 125 Gold */}
            <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="topup1">
              {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
              <input className="d-none" type="radio" id="topup1" name="topup" value="topup1" />
              <div className="detail-card">
                <div className="d-flex justify-content-between">
                  <p className="text-3xl color-palette-1 m-0">
                    <span className="fw-medium">125</span>
                    Gold
                  </p>
                  <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                    <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-lg color-palette-1 m-0">Rp 3.250.000</p>
              </div>
            </label>

            {/* Top Up 2 - 225 Gold */}
            <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="topup2">
              {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
              <input className="d-none" type="radio" id="topup2" name="topup" value="topup2" />
              <div className="detail-card">
                <div className="d-flex justify-content-between">
                  <p className="text-3xl color-palette-1 m-0">
                    <span className="fw-medium">225</span>
                    Gold
                  </p>
                  <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                    <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-lg color-palette-1 m-0">Rp 3.250.000</p>
              </div>
            </label>

            {/* Top Up 3 - 350 Gold */}
            <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="topup3">
              {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
              <input className="d-none" type="radio" id="topup3" name="topup" value="topup3" />
              <div className="detail-card">
                <div className="d-flex justify-content-between">
                  <p className="text-3xl color-palette-1 m-0">
                    <span className="fw-medium">350</span>
                    Gold
                  </p>
                  <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                    <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-lg color-palette-1 m-0">Rp 3.250.000</p>
              </div>
            </label>
            
            {/* Top Up 4 - 550 Gold */}
            <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="topup4">
              {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
              <input className="d-none" type="radio" id="topup4" name="topup" value="topup4" />
              <div className="detail-card">
                <div className="d-flex justify-content-between">
                  <p className="text-3xl color-palette-1 m-0">
                    <span className="fw-medium">550</span>
                    Gold
                  </p>
                  <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                    <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                {/* Price is missing in the screenshot for topup4, using placeholder */}
                <p className="text-lg color-palette-1 m-0">Rp 3.250.000</p> 
              </div>
            </label>

            {/* Top Up 5 - 750 Gold */}
            <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="topup5">
              {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
              <input className="d-none" type="radio" id="topup5" name="topup" value="topup5" />
              <div className="detail-card">
                <div className="d-flex justify-content-between">
                  <p className="text-3xl color-palette-1 m-0">
                    <span className="fw-medium">750</span>
                    Gold
                  </p>
                  <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                    <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <p className="text-lg color-palette-1 m-0">Rp 3.250.000</p>
              </div>
            </label>
          </div>
        </div>
        
        {/* --- Payment Method Section --- */}

        <div className="pb-md-50 pb-20">
          <p className="text-lg fw-medium color-palette-1 mb-10 mb-0">Payment Method</p>
          <fieldset id="paymentMethod">
            <div className="row justify-content-between">
              {/* Payment Method - Transfer */}
              <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="transfer">
                {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
                <input className="d-none" type="radio" id="transfer" name="paymentMethod" value="transfer" />
                <div className="detail-card">
                  <div className="d-flex justify-content-between">
                    <p className="text-3xl color-palette-1 m-0">Transfer</p>
                    <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                      <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-lg color-palette-1 m-0">Worldwide Available</p>
                </div>
              </label>

              {/* Payment Method - VISA/Credit Card */}
              <label className="col-lg-4 col-sm-6 ps-md-15 pe-md-15 pt-md-15 pb-md-15 pt-10 pb-10" htmlFor="visa">
                {/* Type '{ children: Element[]; className: string; for: string; }' is assumed to be a prop type definition error/warning from the IDE, not actual JSX content */}
                <input className="d-none" type="radio" id="visa" name="paymentMethod" value="visa" />
                <div className="detail-card">
                  <div className="d-flex justify-content-between">
                    <p className="text-3xl color-palette-1 m-0">VISA</p>
                    <svg id="icon-check" width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <circle cx="10" cy="10" r="10" fill="#CDF1FF" />
                      <path d="M5.83301 10L8.46459 12.5L14.1663 7.5" stroke="#00BAFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </div>
                  <p className="text-lg color-palette-1 m-0">Credit Card</p>
                </div>
              </label>
              
              {/* Placeholder div for layout adjustment */}
              <div className="col-lg-4 col-sm-6"></div> 
            </div>
          </fieldset>
        </div>
        
        {/* --- Bank Account Section --- */}

        <div className="pb-50">
          <label htmlFor="bankAccount" className="form-label text-lg fw-medium color-palette-1 mb-10">Bank Account Name</label>
          <input type="text" className="form-control rounded-pill text-lg" id="bankAccount" name="bankAccount" aria-describedby="bankAccount" placeholder="Enter your Bank Account Name" />
        </div>
        
        <div className="d-sm-block d-flex flex-column w-100">
          <a href="/checkout" type="submit" className="btn btn-submit rounded-pill fw-medium text-white border-0 text-lg">Continue</a>
        </div>
      </div>
    </form>
  );
}