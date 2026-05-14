/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Hint {
  id: string;
  category: string;
  title: string;
  points: string[];
  type?: 'modality' | 'pathology' | 'anatomy' | 'classification' | 'modic';
}

export const CATEGORIES = [
  "All",
  "Trauma",
  "Degeneration",
  "Infection",
  "Tumors & Metastases",
  "Anatomy",
  "Disc Herniation",
  "Classification",
];

export const HINTS: Hint[] = [
  {
    id: "trauma-modality",
    category: "Trauma",
    title: "Imaging of Choice in Trauma",
    points: [
      "Trauma spine → First imaging = X-ray",
      "Spinal cord/nerve roots → Best = MRI",
      "Fracture details/posterior elements → Best = CT",
      "Bone metastasis → Radionuclide bone scan"
    ],
    type: 'modality'
  },
  {
    id: "anatomy-basics",
    category: "Anatomy",
    title: "Anatomical Basics",
    points: [
      "Facet joint = Synovial joint",
      "Facet joint degeneration → Osteoarthritis (OA) risk ↑",
      "Normal vertebral body = Rectangular on lateral view",
      "Schmorl node = Shallow endplate indentation due to disc protrusion"
    ],
    type: 'anatomy'
  },
  {
    id: "disc-height",
    category: "Anatomy",
    title: "Disc Height Variations",
    points: [
      "Cervical/thoracic discs → same height all levels",
      "Lumbar discs → height increases downward",
      "Lumbosacral disc usually narrower",
      "Exception: L5-S1 can be smaller than L4-L5"
    ],
    type: 'anatomy'
  },
  {
    id: "degeneration-basics",
    category: "Degeneration",
    title: "Disc Degeneration",
    points: [
      "Disc space narrowing causes = degeneration + infection + herniation",
      "Early disc degeneration MRI = disc dehydration",
      "Late degeneration = osteophytes + ankylosis"
    ],
    type: 'pathology'
  },
  {
    id: "vertebral-collapse",
    category: "Tumors & Metastases",
    title: "Vertebral Collapse Differential",
    points: [
      "Vertebral collapse + preserved disc = metastasis/myeloma",
      "Vertebral collapse + narrowed disc = infection",
      "Osteoporosis collapse = most common",
      "Osteoporosis = intact pedicles",
      "Trauma compression fracture = wedge vertebra",
      "Eosinophilic granuloma = vertebra plana"
    ],
    type: 'pathology'
  },
  {
    id: "pedicle-signs",
    category: "Tumors & Metastases",
    title: "Pedicle Signs",
    points: [
      "Pedicle destruction = metastasis until proven otherwise",
      "Pedicle widening = meningioma/neurofibroma"
    ],
    type: 'pathology'
  },
  {
    id: "dense-vertebra",
    category: "Tumors & Metastases",
    title: "Dense Vertebra DDx",
    points: [
      "Dense vertebra causes = metastasis + lymphoma + Paget + hemangioma",
      "Breast/prostate cancer → sclerotic metastasis",
      "Thyroid/RCC → pure lytic metastasis",
      "Lung/breast/thyroid → mixed lytic lesions"
    ],
    type: 'pathology'
  },
  {
    id: "paget-vs-hemangioma",
    category: "Tumors & Metastases",
    title: "Paget vs Hemangioma",
    points: [
      "Paget disease = enlarged vertebra + coarse trabeculation",
      "Hemangioma = corduroy sign + polka dot sign",
      "Paget vertebra size ↑",
      "Hemangioma vertebra size normal"
    ],
    type: 'pathology'
  },
  {
    id: "infection-basics",
    category: "Infection",
    title: "Infection Characteristics",
    points: [
      "Infection hallmark = disc destruction + adjacent vertebral destruction",
      "TB spine = large paravertebral shadow",
      "Pyogenic infection = sclerosis + small shadow",
      "TB spine = disc involvement unlike metastasis"
    ],
    type: 'pathology'
  },
  {
    id: "trauma-fractures",
    category: "Trauma",
    title: "Trauma Mechanics & Fractures",
    points: [
      "Spine trauma unstable = middle/posterior column injury",
      "Most common injury mechanism = hyperflexion",
      "Hyperextension injury = hangman fracture",
      "Axial load injury = Jefferson fracture (C1)",
      "Whiplash = severe extension-flexion injury"
    ],
    type: 'pathology'
  },
  {
    id: "trauma-advanced",
    category: "Trauma",
    title: "Advanced Trauma Imaging",
    points: [
      "CT best for = burst fracture/dislocation/bone fragments",
      "MRI best for = cord hemorrhage/contusion"
    ],
    type: 'modality'
  },
  {
    id: "spondylosis",
    category: "Degeneration",
    title: "Cervical Spondylosis",
    points: [
      "Most common cervical spondylosis level = C5-C6",
      "Spondylosis signs = disc narrowing + sclerosis + osteophytes",
      "Posterior osteophytes → canal narrowing + root compression",
      "MRI best modality for spondylosis",
      "Cervical osteophytes → cord atrophy"
    ],
    type: 'pathology'
  },
  {
    id: "modic-changes",
    category: "Degeneration",
    title: "Modic Changes",
    points: [
      "Type 1 = early + low T1/high T2 (mimics infection)",
      "Type 2 = fatty replacement",
      "Type 3 = sclerosis"
    ],
    type: 'modic'
  },
  {
    id: "infection-vs-modic",
    category: "Infection",
    title: "Infection vs Modic Type 1",
    points: [
      "Severe pain + ESR/CRP ↑↑ = infection",
      "Mild pain + CRP mild ↑ = degeneration",
      "Hyperintense disc = infection",
      "Hypointense disc = degeneration"
    ],
    type: 'pathology'
  },
  {
    id: "herniation",
    category: "Disc Herniation",
    title: "Disc Herniation",
    points: [
      "Common sites = lower cervical + lower lumbar",
      "Lumbar common levels = L4-L5 + L5-S1",
      "Disc extrusion > protrusion > bulge",
      "Free fragment = sequestration",
      "1/3 disc herniations asymptomatic",
      "Surgery indication = clear nerve root compression"
    ],
    type: 'pathology'
  },
  {
    id: "stenosis",
    category: "Degeneration",
    title: "Spinal Stenosis",
    points: [
      "Spinal stenosis = congenital or acquired",
      "Best assessment = MRI + CT",
      "MRI → canal shape/size",
      "CT → bone compression"
    ],
    type: 'pathology'
  },
  {
    id: "ankylosing-spondylitis",
    category: "Degeneration",
    title: "Ankylosing Spondylitis",
    points: [
      "Ankylosing spondylitis = seronegative arthritis",
      "SI joint disease precedes spine involvement",
      "Bamboo spine = advanced AS",
      "Bamboo spine cause = ligament ossification + bony bridges"
    ],
    type: 'pathology'
  },
  {
    id: "spondylolisthesis",
    category: "Degeneration",
    title: "Spondylolisthesis & Spondylolysis",
    points: [
      "Spondylolisthesis = forward slipping vertebra",
      "Common level = L4-L5",
      "Pars defect without slipping = spondylolysis",
      "Flexion-extension X-ray → stability assessment"
    ],
    type: 'pathology'
  },
  {
    id: "spina-bifida",
    category: "Anatomy",
    title: "Spina Bifida",
    points: [
      "Spina bifida = failure fusion posterior neural elements",
      "Common site = lumbosacral",
      "Meningocele = meninges protrude",
      "Myelomeningocele = spinal cord protrudes",
      "Spina bifida occulta = no external defect/no neuro deficit",
      "Hair tuft + urinary incontinence child = spina bifida occulta"
    ],
    type: 'pathology'
  },
  {
    id: "cord-compression",
    category: "Classification",
    title: "Cord Compression",
    points: [
      "MRI = imaging of choice in cord compression",
      "Most common causes = metastasis + cervical disc herniation",
      "Extradural = most common acute context",
      "Intradural extramedullary DDx = meningioma + schwannoma + neurofibroma",
      "Intramedullary tumor = ependymoma/astrocytoma"
    ],
    type: 'classification'
  }
];
