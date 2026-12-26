import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Hillsview Apartment")
    .items([
      S.listItem()
        .title("Rooms and prices")
        .child(S.documentTypeList("room").title("Rooms and prices")),
      S.listItem()
        .title("Contact details")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.listItem()
        .title("Announcement bar")
        .child(S.document().schemaType("announcement").documentId("announcement")),
      S.listItem()
        .title("Amenities")
        .child(S.documentTypeList("amenity").title("Amenities")),
      S.listItem()
        .title("Nearby places")
        .child(S.documentTypeList("nearbyPlace").title("Nearby places")),
      S.divider(),
      S.listItem()
        .title("Pages")
        .child(
          S.list()
            .title("Pages")
            .items([
              S.listItem()
                .title("Home")
                .child(S.document().schemaType("page").documentId("page-home").title("Home")),
              S.listItem()
                .title("Contact")
                .child(
                  S.document().schemaType("page").documentId("page-contact").title("Contact"),
                ),
              S.divider(),
              S.listItem()
                .title("Other pages")
                .child(S.documentTypeList("page").title("Other pages")),
            ]),
        ),
    ]);
