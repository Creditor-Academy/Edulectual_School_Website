import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const AdmissionsCTA = ({
  imageSrc = "/assets/images/boy-tablet.jpg",
  imageAlt = "Boy joining an online class from home on a laptop",
  applyHref = "/apply-now#application",
}) => (
  <section className="home-admissions-section py-16 lg:py-24">
    <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
      <div className="home-admissions-cta relative overflow-hidden rounded-[2.5rem]">
        <div className="relative z-10 grid items-stretch lg:grid-cols-[68%_32%]">
          <div className="home-admissions-copy p-8 lg:px-14 lg:py-12">
            <h2 className="max-w-[650px] text-[2.2rem] font-extrabold leading-[1.12] text-white lg:text-[3.15rem]">
              Admissions for 2027-28 are open
            </h2>

            <p className="mt-5 max-w-[610px] text-[1.02rem] leading-[1.75] text-white/90 lg:text-[1.08rem]">
              Try a free 2-week trial class with our teachers, then apply when
              you are ready. The ₹999 / USD 12 registration fee is waived
              during our launch.
            </p>

            <div className="home-admissions-fees mt-6 max-w-[610px]">
              <p className="text-[1.05rem] leading-[1.7]">
                Annual fees from <strong>₹71,000</strong> (India) / <strong>USD 2,200</strong>{" "}
                (international families)
              </p>
              <Link
                to="/fees"
                className="home-admissions-fees-link font-bold hover:underline"
              >
                See full fees →
              </Link>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/apply-now#free-trial"
                className="home-admissions-trial-link inline-flex items-center gap-3 rounded-[18px] bg-[#ffd84d] px-7 py-4 font-extrabold text-[#172554] shadow-[0_8px_18px_rgba(15,76,96,0.18)] transition free-trial-cta trial-cta-no-hover"
              >
                Book a free trial
                <ArrowRight size={18} />
              </Link>

              <Link
                to={applyHref}
                className="home-admissions-apply-link inline-flex items-center rounded-[18px] border-2 border-white/90 bg-transparent px-7 py-4 font-extrabold text-white transition hover:bg-white hover:text-[#174b68]"
              >
                Apply 2027–28
              </Link>
            </div>
          </div>

          <div className="home-admissions-image-wrap h-[350px] lg:h-full lg:min-h-[570px]">
            <img
              src={imageSrc}
              alt={imageAlt}
              loading="lazy"
              className="home-admissions-image h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default AdmissionsCTA;
