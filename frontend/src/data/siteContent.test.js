import {
  aboutContent,
  blogCategories,
  deliverables,
  expertiseAreas,
  firmInfo,
  resourceGroups,
  services,
  strengths,
  valuePropositions,
} from "./siteContent";

const normalized = (value) =>
  value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

const expectUnique = (values) => {
  expect(new Set(values).size).toBe(values.length);
};

describe("content blueprint", () => {
  test("contains the complete About content", () => {
    expect(aboutContent.status).toBe("published");
    expect(aboutContent.overview).toHaveLength(2);
    expect(aboutContent.founder.paragraphs).toHaveLength(3);
    expect(strengths).toHaveLength(6);
    expect(deliverables).toHaveLength(6);
    expect(valuePropositions).toHaveLength(6);
    expect(expertiseAreas).toHaveLength(10);
  });

  test("contains 8 published service categories, 9 blocks, and 87 deliverables", () => {
    const serviceBlocks = services.flatMap((service) =>
      service.sections || [{ blockId: service.blockId }]
    );
    const serviceDeliverables = services.flatMap((service) =>
      service.sections
        ? service.sections.flatMap((section) => section.items)
        : service.services
    );

    expect(services).toHaveLength(8);
    expect(services.every((service) => service.status === "published")).toBe(true);
    expect(serviceBlocks).toHaveLength(9);
    expect(serviceDeliverables).toHaveLength(87);
    expectUnique(services.map((service) => service.slug));
    expectUnique(serviceBlocks.map((block) => block.blockId));
    services.forEach((service) => {
      const blocks = service.sections || [{ items: service.services }];
      blocks.forEach((block) => {
        expectUnique(block.items.map(normalized));
      });
    });
  });

  test("contains exactly 35 metadata-only resources with no broken actions", () => {
    const expectedCounts = {
      templates: 16,
      calculators: 8,
      calendars: 5,
      guides: 6,
    };
    const resources = resourceGroups.flatMap((group) => group.items);

    resourceGroups.forEach((group) => {
      expect(group.items).toHaveLength(expectedCounts[group.slug]);
    });
    expect(resources).toHaveLength(35);
    expect(resources.every((item) => item.availability === "metadata-only")).toBe(true);
    expect(resources.every((item) => item.actionUrl === null)).toBe(true);
    expectUnique(resources.map((item) => item.id));
    expectUnique(resources.map((item) => item.slug));
    expectUnique(resources.map((item) => normalized(item.title)));
  });

  test("contains 40 unique editorial topics and blocks incomplete titles", () => {
    const topics = blogCategories.flatMap((group) => group.topics);
    const blocked = topics.filter((topic) => topic.status === "blocked");

    expect(blogCategories).toHaveLength(6);
    expect(topics).toHaveLength(40);
    expect(topics.map((topic) => topic.number)).toEqual(
      Array.from({ length: 40 }, (_, index) => index + 1)
    );
    expect(blocked.map((topic) => topic.number)).toEqual([12, 36]);
    expect(blocked.every((topic) => Boolean(topic.reviewNote))).toBe(true);
    expect(topics.filter((topic) => topic.status !== "blocked")).toHaveLength(38);
    expectUnique(topics.map((topic) => topic.id));
    expectUnique(topics.map((topic) => topic.slug));
    expectUnique(topics.map((topic) => normalized(topic.title)));
  });

  test("uses the approved website and email globally", () => {
    expect(firmInfo.website).toBe("www.jmsolanki.com");
    expect(firmInfo.websiteHref).toBe("https://www.jmsolanki.com");
    expect(firmInfo.email).toBe("jugal@jmsolanki.com");
    expect(firmInfo.phone).toBe("+91 82916 15133");
    expect(firmInfo.phoneHref).toBe("tel:+918291615133");
  });
});
