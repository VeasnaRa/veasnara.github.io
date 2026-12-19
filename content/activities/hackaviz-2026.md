---
title: "We (Team Les Isochrones) won the Special Jury Prize at Hackathon Mobilités 2026"
date: "2026-11-26"
description: "Finalist and Jury's Special Prize winner at Hackaviz Mobilités 2026 (Île-de-France Mobilités) — analyzing public transport job accessibility across 1,285 Île-de-France towns."
tags: ["hackathon", "data-science", "ile-de-france-mobilites", "data-visualization", "open-data", "special-jury-prize"]
thumbnail: "/images/idfm-logo.webp"
thumbnailFit: "contain"
demo: "https://hackathons-mobilites.github.io/hackaviz_2026/?preview=true&projet=5&vue=dataviz"
github: "https://github.com/hackathons-mobilites/hackaviz_2026/tree/main/Resultats/D%C3%A9fi%202%20-%20Les%20mobilit%C3%A9s%20et%20l%E2%80%99emploi/defi-2_equipe-5_les-isochrones"
---

![Île-de-France Mobilités](/images/idfm-logo.webp "small")

This autumn my team, **Les Isochrones**, took part in **Hackaviz Mobilités 2026**, the data visualization hackathon run by Île-de-France Mobilités (IDFM).

![Les Isochrones](https://sokhengdin.dev/api/files/80940544-a9e5-47db-aa94-e1190f5c291f "medium")

IDFM is the public transport authority for Paris and the Île-de-France region: it plans, funds and coordinates the network, while operators such as RATP and SNCF run the trains and buses. This was its fourth hackathon. The 2024 edition was about AI; this one was all about data visualization, showing what IDFM's open data says about life in the region.

There were four challenges:

1. Mobility and climate adaptation
2. Mobility and employment
3. Mobility and its impact on the territory
4. Mobility and inequalities (gender, income and territory)

## Why we picked employment

As master's students, we know how hard it is to find an internship, and a first job is harder still. I live far from central Paris, so I also know how long a trip into the city takes, especially when a train is delayed. Jobs are concentrated in Paris and La Défense, so we asked: **can people who live far away reach those jobs without a car? Where, for whom, and at what time?**

We combined IDFM timetables with data from INSEE (Institut national de la statistique et des études économiques) and computed public transport travel times between all 1,285 towns and Paris arrondissements, at several times of day.

**[Open our interactive story: Working without a car in Île-de-France](https://dataviz.sokhengdin.dev)**

## What we found

### 1. Outer job hubs are islands

Half of the region's jobs (3.0 million) sit in 28 hubs. About half of all workers reach the Paris hubs or La Défense within 45 minutes, but fewer than 5% reach Roissy-CDG, Saint-Quentin-en-Yvelines, Paris-Saclay, Val d'Europe or Melun.

<iframe src="https://dataviz.sokhengdin.dev/?embed=s-hubs&lang=en" title="Interactive map of the 28 job hubs"></iframe>

### 2. A gap of 1 to 40

Within 45 minutes, the median worker reaches 1.3 million jobs, while the worst-served 10% reach fewer than 33,000. The worst served are not the poorest towns but the outer-suburban middle class, where every extra minute of travel counts most.

<iframe src="https://dataviz.sokhengdin.dev/?embed=s-jobs&lang=en" title="Map of jobs reachable within 30, 45 or 60 minutes"></iframe>

### 3. Service follows office hours

Only 9% of daily departures run before 06:00 or after 22:00. After a late shift, the median trip home for a Roissy airport worker is 101 minutes, and 94% of them travel over an hour.

<iframe src="https://dataviz.sokhengdin.dev/?embed=s-air&lang=en" title="Airport workers' trips by time slot"></iframe>

### 4. Tied to the car

Where almost no hub job is reachable within an hour, 74% of commuters drive; where almost all of them are, only 17% do. About 664,000 workers live in "car-captive" towns.

<iframe src="https://dataviz.sokhengdin.dev/?embed=s-car&lang=en" title="Car vs public transport use"></iframe>

### 5. What can be done

We mapped where direct cycling, bike + train, or on-demand transport and express buses would help most. We also simulated the Grand Paris Express: it helps the inner ring far more than the outer ring.

<iframe src="https://dataviz.sokhengdin.dev/?embed=s-sol&lang=en" title="Map of complementary options"></iframe>

<iframe src="https://dataviz.sokhengdin.dev/?embed=s-gpe&lang=en" title="Grand Paris Express scenario"></iframe>

Each chart above is live and interactive. On the site you can also type your own town and see it highlighted on every map, or dig into everything in the [full explorer](https://dataviz.sokhengdin.dev/explorer).

## The result

Les Isochrones was selected as one of six finalists, pitched in Paris on 26 November, and won the **jury's special prize**.

[![Les Isochrones video](https://img.youtube.com/vi/avy1i0CKvgM/hqdefault.jpg)](https://www.youtube.com/watch?v=avy1i0CKvgM)

- Interactive story: [dataviz.sokhengdin.dev](https://dataviz.sokhengdin.dev)
- Code: [SokhengDin/idf-dataviz-2026](https://github.com/SokhengDin/idf-dataviz-2026)

## Some photo from events

<div className="photo-grid">

![IMG_1554](https://sokhengdin.dev/api/files/13d820ef-5907-4111-8bd6-5d51ba699a71)
![IMG_9069](https://sokhengdin.dev/api/files/f4988787-0192-441b-9a32-eba11ea9551c)
![IMG_1546](https://sokhengdin.dev/api/files/d31d8f4b-c12d-459b-94e0-54aa9db2acb6)
![IMG_9249](https://sokhengdin.dev/api/files/27b6bcb9-ff39-46bd-b3be-c9fc659c66d0)

</div>

## What's next

We're always up for another hackathon challenge. We're also graduating soon and looking for internships, jobs or PhD positions in data science, AI engineering, LLM research or software engineering. If you're interested in us, feel free to reach out:

- **Sokheng DIN**: [din.sokheng08@gmail.com](mailto:din.sokheng08@gmail.com)
- **Menghor Thuo**: [thuomenghor@gmail.com](mailto:thuomenghor@gmail.com)
- **Veasna RA** (me): [raveasna15@gmail.com](mailto:raveasna15@gmail.com)
- **Hok Seng**: [senghok789@gmail.com](mailto:senghok789@gmail.com)
