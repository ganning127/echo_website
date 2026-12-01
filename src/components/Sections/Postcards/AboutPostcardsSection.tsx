import Image from "next/image";

export function AboutPostcardsSection() {
  return (
    <section className="w-full max-w-6xl mx-auto px-5 xl:px-0 pt-12 pb-8 grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
      {/* Text */}
      <div className="flex flex-col gap-4">
        <h2
          className="text-[#013161]"
          style={{
            fontSize: "clamp(2rem, 5vw, 3rem)",
          }}
        >
          Fill Out A Card, Fill Up
Our Hearts!
        </h2>
        <div
          className="text-[#013161] space-y-4"
          style={{ fontSize: "1.25rem" }}
        >
          <p>
            It will fill our hearts with joy if you fill up our mailbox! Connection is a
great way to practice a Mind-Well lifestyle. Share your thoughts with
any of your friends from Echoville by filling out a postcard below
          </p>
        </div>
      </div>

      {/* Image */}
      <div className="flex justify-center md:justify-end">
        <Image
                        src="/postcard/Vienna_Writing_Note.png"
                        alt="Vienna writing a note illustration"
                        width={540}
                        height={565}
                        className="m-auto pb-5 w-full max-w-[350px] lg:max-w-[420px] xl:max-w-[480px]"
                      />
      </div>
    </section>
  );
}
