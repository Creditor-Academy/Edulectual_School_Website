import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles } from "lucide-react";

const AdmissionsCTA = ({
  imageSrc = "/assets/images/boy-tablet.jpg",
  imageAlt = "Boy joining an online class from home on a laptop",
}) => (
  <section className="py-16 lg:py-24">
    <div className="mx-auto max-w-[1200px] px-5 lg:px-10">
      <div className="home-admissions-cta relative overflow-hidden rounded-[2.5rem] bg-blue-950">
        <div className="absolute right-0 top-0 h-80 w-80 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute bottom-0 left-0 h-80 w-80 rounded-full bg-yellow-400/10 blur-3xl" />

        <div className="relative z-10 grid items-center lg:grid-cols-2">
          <div className="p-8 lg:p-14">
            <span className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-[0.15em] text-yellow-300">
              <Sparkles size={16} />
              Admissions open 2027–28
            </span>

            <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white lg:text-5xl">
              Your child&apos;s next chapter starts here.
            </h2>

            <p className="mt-6 leading-7 text-blue-100">
              Try a free 2-week trial class with our teachers, experience online
              learning and apply when you are ready. The ₹999 / USD 12
              registration fee is waived during our launch.
            </p>

            <p className="mt-5 leading-7 text-blue-100">
              Annual fees from{" "}
              <span className="font-bold text-white">₹71,000</span> (India) /
              <span className="font-bold text-white"> USD 2,200</span>{" "}
              (international families).
              <Link
                to="/fees"
                className="home-admissions-fees-link font-bold hover:underline"
              >
                {" "}See full fees →
              </Link>
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                to="/apply-now#free-trial"
                className="home-admissions-trial-link inline-flex items-center gap-3 rounded-2xl bg-blue-500 px-6 py-4 font-bold transition free-trial-cta free-trial-cta-blue trial-cta-no-hover"
              >
                Book a free trial
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/apply-now#apply"
                className="home-admissions-apply-link inline-flex items-center gap-3 rounded-2xl bg-white px-6 py-4 font-bold transition hover:bg-blue-50"
              >
                Apply 2027–28
              </Link>
            </div>
          </div>

          <div className="h-full min-h-[350px] lg:min-h-[550px]">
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
