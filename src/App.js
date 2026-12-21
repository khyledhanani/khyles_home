import React from 'react';
import './App.css';

const github = 'https://github.com/khyledhanani';
const robots = github + '/dual-humanoid-retargeting';

const showSelectedWork = false;
const work = [
  ['01 / Robotics','How do two robots shake hands?', 'I rebuilt two motion retargeting methods, SCAR and Rhythm IAMR, from their papers. Both solve for the poses of two Unitree G1 humanoids together, so that matching a human gesture also accounts for where the other robot is.',
  'I evaluated contact and collision errors across 24 Inter-X motion windows. The published runs use an earlier body model. Changing that model altered about 17% of the source hand-contact labels, so those scores apply to the earlier version only.',
  [['Code',robots],['Benchmark notes',robots+'/blob/HEAD/docs/results.md']]],
  ['02 / Applied ML','Learning personal taste at Look Alive','I co-founded and shipped an iOS fashion app that reached 800 weekly active users. A PyTorch reranker improved held-out preference accuracy from 43% to 73% across the evaluation set.',
  'I modelled taste with a Gaussian process over image embeddings. Each interaction updated the model, and its uncertainty helped decide what to show next. I also built the catalogue pipeline for 558,000+ products. We closed the app in November 2026 due to regulatory constraints.',[]],
  ['03 / Robot learning','Learning a world model from pixels','I built a DreamerV2-inspired agent that learns a model of its environment from visual observations. I trained and tested it in MiniWorld, from a single room to a maze.',
  'A recurrent state-space model tracks what the agent has seen. The actor and critic learn from trajectories imagined in that latent space.',[['Code',github+'/exploretheworld']]],
  ['04 / MSc thesis','Where should a reasoning model branch?','I studied how to choose points in a language model’s reasoning trace where sampling another continuation might produce a different solution.',
  'My experiments examined token entropy, query attention, trace diversity and which tokens to include in GRPO updates. The repository includes the training and evaluation scripts.',[['Code',github+'/ThesisCodebase']]],
  ['05 / 3D vision','Rendering a scene with Gaussian splats','I implemented a differentiable rasterizer in PyTorch, starting from sparse 3D points and camera poses.',
  'The renderer groups splats by image tile, uses spherical harmonics for view-dependent colour and blends them front to back.',[['Code',github+'/Fun-Gaussian-Splats']]]
];

export default function App(){
  return <>
    <header id="top">
      <h1>Khyle Dhanani</h1>
      <nav aria-label="Contact">
        <a href={github}>GitHub</a>
        <a href="mailto:khyledhanani@gmail.com">Email</a>
        <a href="https://www.linkedin.com/in/khyledhanani">LinkedIn</a>
      </nav>
    </header>
    <main>
      <section className="intro">
        <img className="portrait" src="./headshot.JPG" alt="Khyle Dhanani" width="166" height="200" />
        <p>I studied computational statistics and machine learning at University College London and mathematics at the University of Waterloo. Most recently, I co-founded Look Alive, a fashion tech company we shut down in November 2026.</p>
        <p>I’m now most interested in general-purpose robotics, especially how robots learn to move and coordinate with one another and with humans.</p>
        <p>I’m a huge Manchester United fan. I also enjoy chess, sim racing and the occasional philosophy of mathematics book.</p>
      </section>
      <section className="journey">
        <h2>Journey</h2>
        <ol>
          <li><small>2020 – 2025</small><p>I studied mathematics at the University of Waterloo, focussing on mathematical finance, with a minor in computer science. My co-ops included quantitative development at Global X, risk management at Manulife Investments and TD Asset Management, and automated trading at TD Securities.</p></li>
          <li><small>2025 – 2026</small><p>I moved into machine learning with an MSc in Computational Statistics and Machine Learning at University College London. At UCL, I researched humanoid interaction under Professor Iasonas Kokkinos. During my thesis, I was a visiting researcher at ELM, where I studied how to encourage language models to branch into different reasoning paths.</p></li>
          <li><small>Aug – Nov 2026</small><p>I co-founded Look Alive, a fashion tech company. We reached 3,200 users in our first month and shut down in November.</p></li>
        </ol>
      </section>
      {showSelectedWork && <section id="work"><h2>Selected work</h2>
      {work.map(([field,title,summary,more,links])=><article key={field}>
        <small>{field}</small><div><h3>{title}</h3><p>{summary}</p>
        <details><summary>Technical notes</summary><p>{more}</p></details></div>
        <div className="links">{links.map(([label,url])=><a key={label} href={url}>{label} ↗</a>)}</div>
      </article>)}</section>}
    </main>
    <footer><a href="mailto:khyledhanani@gmail.com">khyledhanani@gmail.com ↗</a><a href="#top">Back to top ↑</a></footer>
  </>
}
