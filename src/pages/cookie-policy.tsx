import { SEO } from "@/components/common/SEO";
import { DocumentLayout } from "@/components/layouts/Document";
import { NextPage } from "next";

const Page: NextPage = () => {
  return (
    <DocumentLayout title="Cookie Policy">
      <SEO pageKey="cookie-policy" />
      <h4>What Are Cookies</h4>
      <p>
        As is common practice with almost all professional websites this site
        uses cookies, which are tiny files that are downloaded to your computer,
        to improve your experience. This page describes what information they
        gather, how we use it and why we sometimes need to store these cookies.
        We will also share how you can prevent these cookies from being stored
        however this may downgrade or &quot;break&quot; certain elements of the sites
        functionality.
      </p>
      <br />
      <br />
      <h4>How We Use Cookies</h4>
      <p>
        We use cookies for a variety of reasons detailed below. Unfortunately in
        most cases there are no industry standard options for disabling cookies
        without completely disabling the functionality and features they add to
        this site. It is recommended that you leave on all cookies if you are
        not sure whether you need them or not in case they are used to provide a
        service that you use.
      </p>
      <br />
      <br />
      <h4>Disabling Cookies</h4>
      <p>
        You can prevent the setting of cookies by adjusting the settings on your
        browser (see your browser Help for how to do this). Be aware that
        disabling cookies will affect the functionality of this and many other
        websites that you visit. Disabling cookies will usually result in also
        disabling certain functionality and features of the this site. Therefore
        it is recommended that you do not disable cookies.
      </p>
      <br />
      <br />
      <h4>The Cookies We Set</h4>
      <p>
        When you submit data to through a form such as those found on contact
        pages or comment forms cookies may be set to remember your user details
        for future correspondence.
        <br />
        In order to provide you with a great experience on this site we provide
        the functionality to set your preferences for how this site runs when
        you use it. In order to remember your preferences we need to set cookies
        so that this information can be called whenever you interact with a page
        is affected by your preferences.
      </p>
      <br />
      <br />
      <h4>Third Party Cookies</h4>
      <p>
        In some special cases we also use cookies provided by trusted third
        parties. The following section details which third party cookies you
        might encounter through this site.
        <br />
        This site uses Google Analytics which is one of the most widespread and
        trusted analytics solution on the web for helping us to understand how
        you use the site and ways that we can improve your experience. These
        cookies may track things such as how long you spend on the site and the
        pages that you visit so we can continue to produce engaging content.
        <br />
        For more information on Google Analytics cookies, see the official
        Google Analytics page.
        <br />
        From time to time we test new features and make subtle changes to the
        way that the site is delivered. When we are still testing new features
        these cookies may be used to ensure that you receive a consistent
        experience whilst on the site whilst ensuring we understand which
        optimisations our users appreciate the most.
        <br />
        As we sell products it&apos;s important for us to understand statistics about
        how many of the visitors to our site actually make a purchase and as
        such this is the kind of data that these cookies will track. This is
        important to you as it means that we can accurately make business
        predictions that allow us to monitor our advertising and product costs
        to ensure the best possible price.
        <br />
        The Google AdSense service we use to serve advertising uses a
        DoubleClick cookie to serve more relevant ads across the web and limit
        the number of times that a given ad is shown to you.
        <br />
        For more information on Google AdSense see the official Google AdSense
        privacy FAQ.
        <br />
        We also use social media buttons and/or plugins on this site that allow
        you to connect with your social network in various ways. For these to
        work the following social media sites including; Facebook, will set
        cookies through our site which may be used to enhance your profile on
        their site or contribute to the data they hold for various purposes
        outlined in their respective privacy policies.
      </p>

      <br />
      <br />
      <h4>More Information</h4>
      <p>
        Hopefully that has clarified things for you and as was previously
        mentioned if there is something that you aren&apos;t sure whether you need or
        not it&apos;s usually safer to leave cookies enabled in case it does interact
        with one of the features you use on our site. However if you are still
        looking for more information then you can contact us through one of our
        preferred contact methods.
      </p>
      <br />
      <br />
      <p>
        Address: No. 29/3, Kirimandala Mawatha, Nawala, Rajagiriya, Sri Lanka
        <br />
        Tel :{" "}
        <a
          href="tel:+94112861800"
          className="underline hover:text-red transition-colors duration-300"
        >
          +94 112861800
        </a>
        <br />
        Fax :{" "}
        <a
          href="fax:+94112865847"
          className="underline hover:text-red transition-colors duration-300"
        >
          +94 112865847
        </a>
        <br />
        E-mail :{" "}
        <a
          href="mailto:legal@navesta.com"
          className="underline hover:text-red transition-colors duration-300"
        >
          legal@navesta.com
        </a>
        <br />
        <br />
        Last Edited on January 2, 2018
      </p>
    </DocumentLayout>
  );
};
export default Page;
