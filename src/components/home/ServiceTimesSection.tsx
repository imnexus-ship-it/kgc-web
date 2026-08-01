import Button from "@/components/ui/Button";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceSchedule from "@/components/ui/ServiceSchedule";
import { churchInfo } from "@/data/site";

export default function ServiceTimesSection() {
  return (
    <section className="bg-background-soft py-20 sm:py-28">
      <div className="container-app">
        <div className="max-w-3xl">
          <SectionHeading
            eyebrow="Sunday – Every Week"
            title="Weija Headquarters Service Times"
            description="Join us for worship, prayer and teaching at our main location. See our branches page for full schedules across all seven locations."
          />
          {churchInfo.serviceTimes && churchInfo.serviceTimes.length > 0 && (
            <div className="mt-10">
              <ServiceSchedule
                serviceTimes={churchInfo.serviceTimes}
                branchName="Weija Headquarters"
                showIcons={true}
                showCurrentDayHighlight={true}
              />
            </div>
          )}
          <div className="mt-8">
            <Button href="/branches" size="lg">
              View All Branch Service Times
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
