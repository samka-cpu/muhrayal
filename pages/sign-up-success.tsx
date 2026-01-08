import Image from "next/image";

export default function SignUpSuccess() {
  return (
    <section className="sign-up-success mx-auto pt-md-179 pb-md-179 pt-150 pb-100">
      <div className="container-fluid text-center">
        <Image
          src="/assets/img/Sign-up-success-1.png"
          width={316}
          height={300}
          alt="Success"
          className="mx-auto"
        />

        <div className="pt-70 pb-md-50 pb-150">
          <h2 className="text-4xl fw-bold color-palette-1 mb-10">Well Done!</h2>
          <p className="text-lg color-palette-1 m-0">
            Kamu sudah bisa melakukan top up <br /> dan menjadi pemenang!
          </p>
        </div>

        <a
          href="/"
          className="btn btn-top-up fw-medium text-lg text-white rounded-pill"
        >
          Top Up
        </a>
      </div>
    </section>
  );
}
