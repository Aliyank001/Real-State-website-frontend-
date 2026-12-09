# Good Acre Realty

Good Acre Realty is a fictional Austin, Texas residential real-estate demo. It uses static HTML, CSS, and JavaScript with local, AI-generated photography.

## Run locally

Open `index.html` in a browser or serve the project directory with any static host. To run a local server with Python:

```text
python -m http.server 8000
```

Then open http://localhost:8000.

## Try the demo

- Search by neighborhood, property type, and price. The listings also have tabs for sales, rentals, and new construction.
- Save homes with the heart button and open **Saved homes** to see your shortlist. Saved listing IDs stay in this browser when local storage is available.
- Sort by price or square footage. Price sorting groups purchase listings first and monthly rentals second.
- Open a property to browse its gallery. Choose **Request a tour** to preselect that property in the tour form.
- Estimate a monthly fixed-rate mortgage payment in USD. Choose **Estimate payments** from a sale or new-build listing to prefill the home price. Enter known taxes, insurance, and association dues to include them in your estimate.
- Switch neighborhoods to see local descriptions, browse matching homes, or open Google Maps.
- Choose an agent from **Our Team** to prefill the contact form.
- Submit a completed inquiry or tour form to download a text draft. The forms run locally and have no server, lead delivery, or appointment scheduling.
- Read the buyer FAQ for common questions about tours, saved homes, and new construction. The site's motion effects respect the browser's reduced-motion preference.

## Customize

Update listing and neighborhood data in `script.js`, team and company copy in `index.html`, and the visual design in `styles.css`. The `assets` directory contains illustrative images for the fictional listings and team. A live launch would need verified listings and business details plus a delivery or scheduling service for the forms.
