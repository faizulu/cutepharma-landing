# CutePharmaJobs Landing

Candidate-first landing page redesign for [cutepharmajobs.com](https://www.cutepharmajobs.com/).

## Problem this solves

The previous portal selector showed Candidate and Employer as equal cards, so many candidates registered on the employer side by mistake.

## What changed

- Candidate register / login is the primary path
- Job categories route into **candidate registration** only
- Employer login is a quiet link in the header and footer

## Brand tokens (from live site)

| Token | Value |
| --- | --- |
| Candidate blue | `#2563eb` / `#1d4ed8` |
| Employer green | `#059669` / `#047857` |
| Font | Plus Jakarta Sans |
| Page bg | `#f8fafc` |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Links used

- Candidate register: `https://www.cutepharmajobs.com/candidate/register`
- Candidate login: `https://www.cutepharmajobs.com/candidate/login`
- Employer login: `https://www.cutepharmajobs.com/employer/login`
