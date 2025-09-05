"use client";

import OtherInqueriesSection from "@/components/contact-us-components/contact-bottom-inqueries/OtherInqueriesSection";
import DeliveryProcessSection from "@/components/contact-us-components/contact-us-features-menus/DeliveryProcessSection";
import ContactFormSection from "@/components/contact-us-components/contact-us-form/ContactFormSection";
import ContactUsHeader from "@/components/contact-us-components/contact-us-header/ContactUsHeader";
import VisitShowroomSection from "@/components/contact-us-components/Visit-showroom-section/VisitShowroomSection";
import React from "react";

function ContactUsPage() {
  return (
    <>
      <ContactUsHeader />
      <ContactFormSection/>
      <DeliveryProcessSection/>
      <VisitShowroomSection/>
      <OtherInqueriesSection/>
    </>
  );
}

export default ContactUsPage;
