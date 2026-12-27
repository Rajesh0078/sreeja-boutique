import React from "react";

const NewsLetter = () => {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="grid gap-8 border border-[#D8C5B2] bg-[#FBF8F4] px-6 py-10 sm:px-10 lg:grid-cols-[1fr_auto] lg:items-center lg:px-14 lg:py-12"
    >
      <div className="max-w-xl">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9A6B56]">
          A note from us
        </p>
        <h2
          id="newsletter-title"
          className="mt-3 font-brand text-4xl font-medium text-[#321D24] sm:text-5xl"
        >
          Letters from the boutique
        </h2>
        <p className="mt-3 text-sm leading-6 text-[#81736D]">
          New collections, styling inspiration and a little something special
          delivered to your inbox.
        </p>
      </div>
      <form
        action="#"
        method="get"
        onSubmit={(event) => event.preventDefault()}
        className="flex w-full max-w-xl flex-col gap-3 sm:flex-row lg:min-w-[440px]"
      >
        <label className="sr-only" htmlFor="newsletter-email">
          Your email address
        </label>
        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="Your email address"
          required
          className="h-12 min-w-0 flex-1 border border-[#D8CFC7] bg-white px-4 text-sm text-[#321D24] outline-none placeholder:text-[#A99C94] focus:border-[#8A4658]"
        />
        <button
          type="submit"
          className="h-12 bg-[#681C32] px-7 text-xs font-semibold uppercase tracking-[0.16em] text-white transition-colors hover:bg-[#4E1728]"
        >
          Subscribe
        </button>
      </form>
    </section>
  );
};

export default NewsLetter;
