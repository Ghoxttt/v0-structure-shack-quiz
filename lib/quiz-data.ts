export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export interface QuizCategory {
  id: string;
  title: string;
  description: string;
  icon: string;
  questionCount: number;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  color: string;
  quizzes: Quiz[];
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
}

export const categories: QuizCategory[] = [
  {
    id: "skeletal",
    title: "Skeletal System",
    description:
      "Identify bones, joints, and skeletal structures throughout the human body.",
    icon: "Bone",
    questionCount: 30,
    difficulty: "Beginner",
    color: "hsl(199, 89%, 48%)",
    quizzes: [
      {
        id: "skeletal-bones-basics",
        title: "Bones Basics",
        description: "Identify the major bones of the human skeleton.",
        questions: [
          {
            id: "sk-1",
            question: "How many bones are in the adult human body?",
            options: ["186", "206", "226", "256"],
            correctAnswer: 1,
            explanation:
              "The adult human body contains 206 bones. Infants are born with approximately 270 bones, many of which fuse together during development.",
          },
          {
            id: "sk-2",
            question: "Which is the longest bone in the human body?",
            options: ["Humerus", "Tibia", "Femur", "Fibula"],
            correctAnswer: 2,
            explanation:
              "The femur (thigh bone) is the longest and strongest bone in the human body, extending from the hip to the knee.",
          },
          {
            id: "sk-3",
            question: "What is the smallest bone in the human body?",
            options: ["Stapes", "Incus", "Malleus", "Hyoid"],
            correctAnswer: 0,
            explanation:
              "The stapes (stirrup) is the smallest bone in the human body, located in the middle ear. It measures approximately 3mm in length.",
          },
          {
            id: "sk-4",
            question:
              "Which bone protects the brain?",
            options: ["Sternum", "Cranium", "Scapula", "Clavicle"],
            correctAnswer: 1,
            explanation:
              "The cranium (skull) is a bony structure that forms the head and encloses and protects the brain.",
          },
          {
            id: "sk-5",
            question: "The patella is commonly known as the:",
            options: ["Elbow cap", "Hip bone", "Kneecap", "Ankle bone"],
            correctAnswer: 2,
            explanation:
              "The patella is a small, flat, triangular bone located at the front of the knee joint, commonly known as the kneecap.",
          },
          {
            id: "sk-6",
            question:
              "How many vertebrae make up the human spinal column?",
            options: ["26", "30", "33", "36"],
            correctAnswer: 2,
            explanation:
              "The spinal column consists of 33 vertebrae: 7 cervical, 12 thoracic, 5 lumbar, 5 sacral (fused), and 4 coccygeal (fused).",
          },
          {
            id: "sk-7",
            question: "Which bone is also known as the collarbone?",
            options: ["Scapula", "Sternum", "Clavicle", "Humerus"],
            correctAnswer: 2,
            explanation:
              "The clavicle, commonly called the collarbone, connects the arm to the trunk of the body and is one of the most commonly fractured bones.",
          },
          {
            id: "sk-8",
            question: "The mandible is the:",
            options: [
              "Upper jaw bone",
              "Lower jaw bone",
              "Cheekbone",
              "Nasal bone",
            ],
            correctAnswer: 1,
            explanation:
              "The mandible is the lower jawbone and is the largest, strongest bone of the face. It holds the lower teeth in place.",
          },
          {
            id: "sk-9",
            question: "How many pairs of ribs does the human body have?",
            options: ["10", "11", "12", "13"],
            correctAnswer: 2,
            explanation:
              "Humans have 12 pairs of ribs. The first 7 pairs are true ribs (attached directly to the sternum), pairs 8-10 are false ribs, and pairs 11-12 are floating ribs.",
          },
          {
            id: "sk-10",
            question:
              "What type of joint is the shoulder?",
            options: [
              "Hinge joint",
              "Pivot joint",
              "Ball-and-socket joint",
              "Saddle joint",
            ],
            correctAnswer: 2,
            explanation:
              "The shoulder is a ball-and-socket joint, allowing the greatest range of motion of any joint in the body.",
          },
        ],
      },
      {
        id: "skeletal-axial",
        title: "Axial Skeleton",
        description: "Test your knowledge of the skull, spine, and rib cage.",
        questions: [
          {
            id: "ska-1",
            question: "How many bones make up the cranium?",
            options: ["6", "8", "10", "12"],
            correctAnswer: 1,
            explanation:
              "The cranium is made up of 8 bones: frontal, 2 parietal, occipital, 2 temporal, sphenoid, and ethmoid.",
          },
          {
            id: "ska-2",
            question:
              "Which cervical vertebra is also known as the atlas?",
            options: ["C1", "C2", "C3", "C7"],
            correctAnswer: 0,
            explanation:
              "The first cervical vertebra (C1) is called the atlas because it supports the globe of the head, named after the Greek Titan Atlas.",
          },
          {
            id: "ska-3",
            question: "The sternum is composed of how many parts?",
            options: ["2", "3", "4", "5"],
            correctAnswer: 1,
            explanation:
              "The sternum (breastbone) is composed of 3 parts: the manubrium, the body, and the xiphoid process.",
          },
          {
            id: "ska-4",
            question:
              "Which bone is known as the 'keystone' of the cranial floor?",
            options: [
              "Frontal bone",
              "Sphenoid bone",
              "Ethmoid bone",
              "Temporal bone",
            ],
            correctAnswer: 1,
            explanation:
              "The sphenoid bone is called the keystone of the cranial floor because it articulates with all other cranial bones.",
          },
          {
            id: "ska-5",
            question:
              "How many cervical vertebrae are in the human spine?",
            options: ["5", "7", "9", "12"],
            correctAnswer: 1,
            explanation:
              "There are 7 cervical vertebrae (C1-C7) in the neck region of the spine.",
          },
          {
            id: "ska-6",
            question: "The hyoid bone is unique because it:",
            options: [
              "Is the largest bone",
              "Does not articulate with any other bone",
              "Is made of cartilage",
              "Has no marrow",
            ],
            correctAnswer: 1,
            explanation:
              "The hyoid bone is unique in that it does not articulate with any other bone. It is suspended by muscles and ligaments in the neck.",
          },
          {
            id: "ska-7",
            question:
              "Which region of the spine has the largest vertebrae?",
            options: ["Cervical", "Thoracic", "Lumbar", "Sacral"],
            correctAnswer: 2,
            explanation:
              "The lumbar vertebrae are the largest and strongest of the movable vertebrae, as they bear the most body weight.",
          },
          {
            id: "ska-8",
            question:
              "What structure passes through the foramen magnum?",
            options: [
              "Carotid artery",
              "Spinal cord",
              "Optic nerve",
              "Jugular vein",
            ],
            correctAnswer: 1,
            explanation:
              "The foramen magnum is the large opening at the base of the skull through which the spinal cord passes to connect with the brainstem.",
          },
          {
            id: "ska-9",
            question:
              "The sacrum is formed by the fusion of how many vertebrae?",
            options: ["3", "4", "5", "6"],
            correctAnswer: 2,
            explanation:
              "The sacrum is formed by the fusion of 5 sacral vertebrae, forming a triangular bone at the base of the spine.",
          },
          {
            id: "ska-10",
            question: "Floating ribs are ribs number:",
            options: ["1-2", "8-10", "11-12", "10-12"],
            correctAnswer: 2,
            explanation:
              "Ribs 11 and 12 are called floating ribs because they do not attach to the sternum or to other ribs at all.",
          },
        ],
      },
      {
        id: "skeletal-appendicular",
        title: "Appendicular Skeleton",
        description: "Identify bones of the arms, legs, and girdles.",
        questions: [
          {
            id: "skb-1",
            question:
              "How many bones are in the human hand (including the wrist)?",
            options: ["19", "23", "27", "31"],
            correctAnswer: 2,
            explanation:
              "Each human hand contains 27 bones: 8 carpal bones (wrist), 5 metacarpals (palm), and 14 phalanges (fingers).",
          },
          {
            id: "skb-2",
            question: "The radius is located on which side of the forearm?",
            options: [
              "Medial (pinky) side",
              "Lateral (thumb) side",
              "Posterior side",
              "Anterior side",
            ],
            correctAnswer: 1,
            explanation:
              "The radius is located on the lateral (thumb) side of the forearm, while the ulna is on the medial (pinky) side.",
          },
          {
            id: "skb-3",
            question: "The pelvic girdle is formed by the fusion of:",
            options: [
              "Ilium, ischium, and pubis",
              "Sacrum, coccyx, and ilium",
              "Femur, tibia, and fibula",
              "Scapula, clavicle, and humerus",
            ],
            correctAnswer: 0,
            explanation:
              "Each side of the pelvic girdle is formed by the fusion of three bones: the ilium, ischium, and pubis, which together form the os coxae (hip bone).",
          },
          {
            id: "skb-4",
            question: "How many tarsal bones are in each foot?",
            options: ["5", "6", "7", "8"],
            correctAnswer: 2,
            explanation:
              "Each foot contains 7 tarsal bones: the calcaneus, talus, navicular, cuboid, and three cuneiforms.",
          },
          {
            id: "skb-5",
            question:
              "The olecranon process is part of which bone?",
            options: ["Radius", "Ulna", "Humerus", "Femur"],
            correctAnswer: 1,
            explanation:
              "The olecranon process is the bony tip of the elbow, which is the proximal end of the ulna.",
          },
          {
            id: "skb-6",
            question: "The scapula is commonly known as the:",
            options: [
              "Collarbone",
              "Breastbone",
              "Shoulder blade",
              "Hip bone",
            ],
            correctAnswer: 2,
            explanation:
              "The scapula, commonly known as the shoulder blade, is a flat triangular bone located on the posterior aspect of the thorax.",
          },
          {
            id: "skb-7",
            question:
              "Which bone is the weight-bearing bone of the lower leg?",
            options: ["Fibula", "Tibia", "Femur", "Patella"],
            correctAnswer: 1,
            explanation:
              "The tibia (shinbone) is the larger and stronger of the two lower leg bones and is the primary weight-bearing bone.",
          },
          {
            id: "skb-8",
            question: "The calcaneus is the:",
            options: [
              "Ankle bone",
              "Heel bone",
              "Toe bone",
              "Arch bone",
            ],
            correctAnswer: 1,
            explanation:
              "The calcaneus is the heel bone and is the largest tarsal bone in the foot.",
          },
          {
            id: "skb-9",
            question:
              "How many phalanges are in each hand?",
            options: ["10", "12", "14", "16"],
            correctAnswer: 2,
            explanation:
              "Each hand has 14 phalanges: 2 in the thumb (proximal and distal) and 3 in each of the other four fingers (proximal, middle, and distal).",
          },
          {
            id: "skb-10",
            question:
              "The greater trochanter is a feature of the:",
            options: ["Humerus", "Tibia", "Femur", "Pelvis"],
            correctAnswer: 2,
            explanation:
              "The greater trochanter is a large, irregular, quadrilateral prominence on the proximal end of the femur, serving as an attachment point for muscles.",
          },
        ],
      },
    ],
  },
  {
    id: "muscular",
    title: "Muscular System",
    description:
      "Learn muscle groups, their origins, insertions, and functions.",
    icon: "Dumbbell",
    questionCount: 30,
    difficulty: "Intermediate",
    color: "hsl(172, 66%, 50%)",
    quizzes: [
      {
        id: "muscular-upper",
        title: "Upper Body Muscles",
        description: "Identify muscles of the arms, chest, and shoulders.",
        questions: [
          {
            id: "mu-1",
            question: "Which muscle is the prime mover for arm flexion at the elbow?",
            options: ["Triceps brachii", "Biceps brachii", "Brachioradialis", "Deltoid"],
            correctAnswer: 1,
            explanation: "The biceps brachii is the prime mover for flexion at the elbow joint. It has two heads (long and short) that originate from the scapula.",
          },
          {
            id: "mu-2",
            question: "The rotator cuff is composed of how many muscles?",
            options: ["3", "4", "5", "6"],
            correctAnswer: 1,
            explanation: "The rotator cuff consists of 4 muscles: supraspinatus, infraspinatus, teres minor, and subscapularis (SITS).",
          },
          {
            id: "mu-3",
            question: "Which muscle is responsible for shrugging the shoulders?",
            options: ["Deltoid", "Trapezius", "Latissimus dorsi", "Rhomboid"],
            correctAnswer: 1,
            explanation: "The trapezius is a large, flat, triangular muscle that extends over the back of the neck and upper thorax. Its upper fibers elevate the scapula (shrugging).",
          },
          {
            id: "mu-4",
            question: "The pectoralis major is located on the:",
            options: ["Back", "Abdomen", "Chest", "Neck"],
            correctAnswer: 2,
            explanation: "The pectoralis major is a thick, fan-shaped muscle located on the anterior chest wall. It is the primary mover of arm flexion and adduction.",
          },
          {
            id: "mu-5",
            question: "Which muscle extends the forearm at the elbow?",
            options: ["Biceps brachii", "Brachialis", "Triceps brachii", "Coracobrachialis"],
            correctAnswer: 2,
            explanation: "The triceps brachii is the primary extensor of the forearm at the elbow. It has three heads: long, lateral, and medial.",
          },
          {
            id: "mu-6",
            question: "The deltoid muscle has how many parts?",
            options: ["2", "3", "4", "5"],
            correctAnswer: 1,
            explanation: "The deltoid has 3 parts (anterior, middle, and posterior) that work together to abduct, flex, and extend the arm at the shoulder.",
          },
          {
            id: "mu-7",
            question: "Which muscle is the widest muscle of the back?",
            options: ["Trapezius", "Rhomboid major", "Latissimus dorsi", "Erector spinae"],
            correctAnswer: 2,
            explanation: "The latissimus dorsi is the widest muscle of the back, responsible for extension, adduction, and internal rotation of the arm.",
          },
          {
            id: "mu-8",
            question: "The serratus anterior is often called the:",
            options: ["Swimmer's muscle", "Boxer's muscle", "Climber's muscle", "Runner's muscle"],
            correctAnswer: 1,
            explanation: "The serratus anterior is called the 'boxer's muscle' because it protracts the scapula, which is essential for throwing a punch.",
          },
          {
            id: "mu-9",
            question: "Which muscle group makes up the forearm flexors?",
            options: ["Extensors", "Pronators and flexors", "Supinators", "Abductors"],
            correctAnswer: 1,
            explanation: "The forearm flexor group includes muscles that flex the wrist and fingers, as well as pronators that rotate the forearm inward.",
          },
          {
            id: "mu-10",
            question: "The infraspinatus is part of which muscle group?",
            options: ["Rotator cuff", "Quadriceps", "Hamstrings", "Abdominals"],
            correctAnswer: 0,
            explanation: "The infraspinatus is one of the four rotator cuff muscles. It primarily laterally (externally) rotates the arm at the shoulder.",
          },
        ],
      },
      {
        id: "muscular-lower",
        title: "Lower Body Muscles",
        description: "Test your knowledge of leg and hip muscles.",
        questions: [
          {
            id: "ml-1",
            question: "Which muscles make up the quadriceps femoris?",
            options: [
              "Biceps femoris, semitendinosus, semimembranosus, gracilis",
              "Vastus lateralis, vastus medialis, vastus intermedius, rectus femoris",
              "Gluteus maximus, medius, minimus, tensor fasciae latae",
              "Gastrocnemius, soleus, plantaris, tibialis anterior",
            ],
            correctAnswer: 1,
            explanation: "The quadriceps femoris consists of four muscles: vastus lateralis, vastus medialis, vastus intermedius, and rectus femoris. They extend the knee.",
          },
          {
            id: "ml-2",
            question: "The gluteus maximus is the primary muscle for:",
            options: ["Hip flexion", "Hip extension", "Hip abduction", "Hip adduction"],
            correctAnswer: 1,
            explanation: "The gluteus maximus is the largest and most superficial gluteal muscle. It is the primary extensor of the hip and is most active during climbing stairs or rising from a seated position.",
          },
          {
            id: "ml-3",
            question: "Which muscle group is on the posterior thigh?",
            options: ["Quadriceps", "Hamstrings", "Adductors", "Abductors"],
            correctAnswer: 1,
            explanation: "The hamstrings are located on the posterior thigh and consist of the biceps femoris, semitendinosus, and semimembranosus. They flex the knee and extend the hip.",
          },
          {
            id: "ml-4",
            question: "The gastrocnemius muscle is located in the:",
            options: ["Thigh", "Hip", "Calf", "Foot"],
            correctAnswer: 2,
            explanation: "The gastrocnemius is the large, superficial muscle of the calf. It plantar flexes the foot and flexes the knee.",
          },
          {
            id: "ml-5",
            question: "Which muscle is the primary hip flexor?",
            options: ["Gluteus maximus", "Iliopsoas", "Piriformis", "Sartorius"],
            correctAnswer: 1,
            explanation: "The iliopsoas (combination of iliacus and psoas major) is the primary hip flexor, responsible for lifting the thigh toward the torso.",
          },
          {
            id: "ml-6",
            question: "The sartorius is the longest muscle in the body. It crosses which joints?",
            options: ["Hip and knee", "Knee and ankle", "Hip and ankle", "Hip only"],
            correctAnswer: 0,
            explanation: "The sartorius crosses both the hip and knee joints. It assists in hip flexion, abduction, and lateral rotation, as well as knee flexion.",
          },
          {
            id: "ml-7",
            question: "The soleus is located deep to which muscle?",
            options: ["Tibialis anterior", "Gastrocnemius", "Peroneus longus", "Plantaris"],
            correctAnswer: 1,
            explanation: "The soleus lies deep to the gastrocnemius in the calf. Together they form the triceps surae and share the Achilles tendon.",
          },
          {
            id: "ml-8",
            question: "Which muscle group adducts the thigh?",
            options: ["Quadriceps", "Hamstrings", "Adductor group", "Gluteals"],
            correctAnswer: 2,
            explanation: "The adductor group (adductor longus, brevis, magnus, gracilis, and pectineus) is responsible for adducting the thigh (bringing it toward the midline).",
          },
          {
            id: "ml-9",
            question: "The tibialis anterior is responsible for:",
            options: ["Plantar flexion", "Dorsiflexion", "Eversion", "Inversion only"],
            correctAnswer: 1,
            explanation: "The tibialis anterior dorsiflexes the foot (pulls the top of the foot toward the shin) and inverts it. It runs along the front of the shin.",
          },
          {
            id: "ml-10",
            question: "The piriformis is located in the:",
            options: ["Anterior thigh", "Medial thigh", "Deep gluteal region", "Calf"],
            correctAnswer: 2,
            explanation: "The piriformis is located in the deep gluteal region. It laterally rotates the hip and is clinically significant because the sciatic nerve passes near or through it.",
          },
        ],
      },
      {
        id: "muscular-core",
        title: "Core and Trunk Muscles",
        description: "Identify muscles of the abdomen and trunk.",
        questions: [
          {
            id: "mc-1",
            question: "The diaphragm is the primary muscle of:",
            options: ["Posture", "Respiration", "Digestion", "Circulation"],
            correctAnswer: 1,
            explanation: "The diaphragm is the primary muscle of respiration. When it contracts, it flattens and increases the volume of the thoracic cavity, drawing air into the lungs.",
          },
          {
            id: "mc-2",
            question: "How many layers of abdominal muscles are there?",
            options: ["2", "3", "4", "5"],
            correctAnswer: 2,
            explanation: "There are 4 layers: external oblique, internal oblique, transversus abdominis, and the rectus abdominis (anterior).",
          },
          {
            id: "mc-3",
            question: "The 'six-pack' muscle is the:",
            options: ["External oblique", "Internal oblique", "Rectus abdominis", "Transversus abdominis"],
            correctAnswer: 2,
            explanation: "The rectus abdominis is the 'six-pack' muscle, running vertically along the front of the abdomen. Tendinous intersections create its segmented appearance.",
          },
          {
            id: "mc-4",
            question: "The erector spinae group is responsible for:",
            options: ["Trunk flexion", "Trunk extension", "Trunk rotation", "Lateral flexion only"],
            correctAnswer: 1,
            explanation: "The erector spinae group runs along the spine and is primarily responsible for extending the trunk (straightening the back).",
          },
          {
            id: "mc-5",
            question: "The external intercostal muscles assist in:",
            options: ["Expiration", "Inspiration", "Trunk rotation", "Lateral flexion"],
            correctAnswer: 1,
            explanation: "The external intercostals elevate the ribs during inspiration, increasing the volume of the thoracic cavity.",
          },
          {
            id: "mc-6",
            question: "Which muscle forms the floor of the pelvic cavity?",
            options: ["Transversus abdominis", "Levator ani", "Psoas major", "Quadratus lumborum"],
            correctAnswer: 1,
            explanation: "The levator ani is the major component of the pelvic floor (pelvic diaphragm), supporting the pelvic organs.",
          },
          {
            id: "mc-7",
            question: "The internal oblique fibers run in which direction?",
            options: ["Vertically", "Horizontally", "Diagonally upward", "Diagonally downward"],
            correctAnswer: 2,
            explanation: "The internal oblique fibers run diagonally upward (perpendicular to the external oblique). They assist in trunk rotation and lateral flexion.",
          },
          {
            id: "mc-8",
            question: "The transversus abdominis functions primarily as a:",
            options: ["Trunk flexor", "Trunk extensor", "Compression muscle", "Hip flexor"],
            correctAnswer: 2,
            explanation: "The transversus abdominis is the deepest abdominal muscle and primarily compresses the abdominal contents, stabilizing the trunk.",
          },
          {
            id: "mc-9",
            question: "The quadratus lumborum is located in the:",
            options: ["Anterior abdomen", "Lateral abdomen", "Posterior abdominal wall", "Pelvic floor"],
            correctAnswer: 2,
            explanation: "The quadratus lumborum is located in the posterior abdominal wall and laterally flexes the trunk and fixes the 12th rib during inspiration.",
          },
          {
            id: "mc-10",
            question: "The linea alba is a:",
            options: ["Muscle", "Tendon", "Fibrous band", "Ligament"],
            correctAnswer: 2,
            explanation: "The linea alba is a fibrous band that runs down the midline of the abdomen, formed by the fusion of the abdominal muscle aponeuroses.",
          },
        ],
      },
    ],
  },
  {
    id: "cardiovascular",
    title: "Cardiovascular System",
    description:
      "Master the heart, blood vessels, and circulatory pathways.",
    icon: "Heart",
    questionCount: 20,
    difficulty: "Intermediate",
    color: "hsl(0, 84%, 60%)",
    quizzes: [
      {
        id: "cardio-heart",
        title: "The Heart",
        description: "Identify the chambers, valves, and structures of the heart.",
        questions: [
          {
            id: "ch-1",
            question: "How many chambers does the human heart have?",
            options: ["2", "3", "4", "5"],
            correctAnswer: 2,
            explanation: "The human heart has 4 chambers: two atria (upper) and two ventricles (lower).",
          },
          {
            id: "ch-2",
            question: "Which chamber of the heart pumps blood to the lungs?",
            options: ["Left atrium", "Right atrium", "Left ventricle", "Right ventricle"],
            correctAnswer: 3,
            explanation: "The right ventricle pumps deoxygenated blood to the lungs through the pulmonary trunk for gas exchange.",
          },
          {
            id: "ch-3",
            question: "The mitral valve is also known as the:",
            options: ["Tricuspid valve", "Bicuspid valve", "Aortic valve", "Pulmonary valve"],
            correctAnswer: 1,
            explanation: "The mitral valve is also called the bicuspid valve because it has two cusps (leaflets). It is located between the left atrium and left ventricle.",
          },
          {
            id: "ch-4",
            question: "Which blood vessel carries oxygenated blood from the lungs to the heart?",
            options: ["Pulmonary artery", "Pulmonary vein", "Superior vena cava", "Aorta"],
            correctAnswer: 1,
            explanation: "The pulmonary veins carry oxygenated blood from the lungs back to the left atrium of the heart.",
          },
          {
            id: "ch-5",
            question: "The pacemaker of the heart is the:",
            options: ["AV node", "SA node", "Bundle of His", "Purkinje fibers"],
            correctAnswer: 1,
            explanation: "The sinoatrial (SA) node is the natural pacemaker of the heart, located in the right atrium. It initiates the electrical impulse that causes the heart to beat.",
          },
          {
            id: "ch-6",
            question: "The largest artery in the body is the:",
            options: ["Pulmonary artery", "Carotid artery", "Aorta", "Femoral artery"],
            correctAnswer: 2,
            explanation: "The aorta is the largest artery in the body. It carries oxygenated blood from the left ventricle to the rest of the body.",
          },
          {
            id: "ch-7",
            question: "Which layer of the heart wall is the thickest?",
            options: ["Epicardium", "Myocardium", "Endocardium", "Pericardium"],
            correctAnswer: 1,
            explanation: "The myocardium is the thickest layer, composed of cardiac muscle tissue responsible for the pumping action of the heart.",
          },
          {
            id: "ch-8",
            question: "The coronary arteries supply blood to the:",
            options: ["Lungs", "Brain", "Heart muscle itself", "Liver"],
            correctAnswer: 2,
            explanation: "The coronary arteries branch off the aorta and supply oxygenated blood to the heart muscle (myocardium) itself.",
          },
          {
            id: "ch-9",
            question: "Deoxygenated blood enters the heart through the:",
            options: ["Aorta", "Pulmonary veins", "Vena cavae", "Pulmonary artery"],
            correctAnswer: 2,
            explanation: "Deoxygenated blood returns to the right atrium through the superior and inferior vena cavae.",
          },
          {
            id: "ch-10",
            question: "The septum divides the heart into:",
            options: ["Upper and lower halves", "Left and right sides", "Front and back", "Inner and outer layers"],
            correctAnswer: 1,
            explanation: "The septum is a muscular wall that divides the heart into left and right sides, preventing the mixing of oxygenated and deoxygenated blood.",
          },
        ],
      },
      {
        id: "cardio-vessels",
        title: "Blood Vessels",
        description: "Learn about arteries, veins, and capillaries.",
        questions: [
          {
            id: "cv-1",
            question: "Which type of blood vessel has the thickest walls?",
            options: ["Veins", "Capillaries", "Arteries", "Venules"],
            correctAnswer: 2,
            explanation: "Arteries have the thickest walls because they must withstand the high pressure of blood being pumped from the heart.",
          },
          {
            id: "cv-2",
            question: "Gas exchange occurs in which blood vessels?",
            options: ["Arteries", "Veins", "Capillaries", "Arterioles"],
            correctAnswer: 2,
            explanation: "Capillaries are the smallest blood vessels with walls only one cell thick, allowing gas, nutrient, and waste exchange between blood and tissues.",
          },
          {
            id: "cv-3",
            question: "Veins contain valves to prevent:",
            options: ["Clotting", "Backflow of blood", "Infection", "High pressure"],
            correctAnswer: 1,
            explanation: "Veins contain one-way valves that prevent the backflow of blood, especially in the limbs where blood must travel against gravity.",
          },
          {
            id: "cv-4",
            question: "The carotid arteries supply blood to the:",
            options: ["Arms", "Legs", "Head and neck", "Abdomen"],
            correctAnswer: 2,
            explanation: "The carotid arteries (common, internal, and external) supply oxygenated blood to the head, neck, and brain.",
          },
          {
            id: "cv-5",
            question: "Which vein is the largest in the body?",
            options: ["Jugular vein", "Femoral vein", "Inferior vena cava", "Portal vein"],
            correctAnswer: 2,
            explanation: "The inferior vena cava is the largest vein in the body, carrying deoxygenated blood from the lower body back to the right atrium.",
          },
          {
            id: "cv-6",
            question: "The pulmonary arteries are unique because they carry:",
            options: ["Oxygenated blood", "Deoxygenated blood", "Lymph", "Plasma only"],
            correctAnswer: 1,
            explanation: "The pulmonary arteries are the only arteries in the body that carry deoxygenated blood, transporting it from the right ventricle to the lungs.",
          },
          {
            id: "cv-7",
            question: "Blood pressure is highest in the:",
            options: ["Veins", "Capillaries", "Arteries", "Venules"],
            correctAnswer: 2,
            explanation: "Blood pressure is highest in the arteries, especially the aorta, because they receive blood directly from the pumping heart.",
          },
          {
            id: "cv-8",
            question: "The hepatic portal vein carries blood from the:",
            options: ["Heart to liver", "Digestive organs to liver", "Liver to heart", "Kidneys to liver"],
            correctAnswer: 1,
            explanation: "The hepatic portal vein carries nutrient-rich blood from the digestive organs (stomach, intestines, spleen) to the liver for processing.",
          },
          {
            id: "cv-9",
            question: "Arterioles regulate blood flow by:",
            options: ["Changing valve position", "Vasoconstriction and vasodilation", "Filtering blood", "Producing red blood cells"],
            correctAnswer: 1,
            explanation: "Arterioles regulate blood flow to tissues by constricting (vasoconstriction) or dilating (vasodilation) their smooth muscle walls.",
          },
          {
            id: "cv-10",
            question: "The circle of Willis is located at the base of the:",
            options: ["Heart", "Lungs", "Brain", "Liver"],
            correctAnswer: 2,
            explanation: "The circle of Willis is an anastomosis (connection) of arteries at the base of the brain that provides collateral blood flow to the brain.",
          },
        ],
      },
    ],
  },
  {
    id: "nervous",
    title: "Nervous System",
    description:
      "Explore the brain, spinal cord, and peripheral nerves.",
    icon: "Brain",
    questionCount: 20,
    difficulty: "Advanced",
    color: "hsl(38, 92%, 50%)",
    quizzes: [
      {
        id: "nervous-brain",
        title: "The Brain",
        description: "Identify the lobes, structures, and functions of the brain.",
        questions: [
          {
            id: "nb-1",
            question: "How many lobes does each cerebral hemisphere have?",
            options: ["3", "4", "5", "6"],
            correctAnswer: 1,
            explanation: "Each cerebral hemisphere has 4 lobes: frontal, parietal, temporal, and occipital.",
          },
          {
            id: "nb-2",
            question: "The occipital lobe is primarily responsible for:",
            options: ["Hearing", "Vision", "Movement", "Language"],
            correctAnswer: 1,
            explanation: "The occipital lobe, located at the back of the brain, contains the primary visual cortex and is primarily responsible for processing visual information.",
          },
          {
            id: "nb-3",
            question: "The cerebellum is responsible for:",
            options: ["Emotions", "Coordination and balance", "Breathing", "Memory storage"],
            correctAnswer: 1,
            explanation: "The cerebellum coordinates voluntary movements, balance, and motor learning. It does not initiate movement but fine-tunes it.",
          },
          {
            id: "nb-4",
            question: "The brainstem consists of the:",
            options: [
              "Cerebrum, cerebellum, and thalamus",
              "Midbrain, pons, and medulla oblongata",
              "Frontal, parietal, and temporal lobes",
              "Hypothalamus, thalamus, and epithalamus",
            ],
            correctAnswer: 1,
            explanation: "The brainstem consists of the midbrain, pons, and medulla oblongata. It controls vital functions like breathing, heart rate, and consciousness.",
          },
          {
            id: "nb-5",
            question: "The hippocampus is associated with:",
            options: ["Vision", "Hearing", "Memory formation", "Motor control"],
            correctAnswer: 2,
            explanation: "The hippocampus, located in the temporal lobe, plays a critical role in the formation of new memories and spatial navigation.",
          },
          {
            id: "nb-6",
            question: "How many cranial nerves are there?",
            options: ["10", "12", "14", "16"],
            correctAnswer: 1,
            explanation: "There are 12 pairs of cranial nerves that emerge directly from the brain (most from the brainstem).",
          },
          {
            id: "nb-7",
            question: "The thalamus acts as a relay station for:",
            options: ["Motor signals only", "Sensory information", "Hormones", "Blood flow"],
            correctAnswer: 1,
            explanation: "The thalamus relays sensory information (except smell) to the appropriate areas of the cerebral cortex for processing.",
          },
          {
            id: "nb-8",
            question: "Broca's area is associated with:",
            options: ["Speech production", "Speech comprehension", "Visual processing", "Hearing"],
            correctAnswer: 0,
            explanation: "Broca's area, located in the left frontal lobe, is essential for speech production and language processing.",
          },
          {
            id: "nb-9",
            question: "The corpus callosum connects:",
            options: ["The brain and spinal cord", "The two cerebral hemispheres", "The cerebrum and cerebellum", "The thalamus and hypothalamus"],
            correctAnswer: 1,
            explanation: "The corpus callosum is a thick band of nerve fibers that connects the left and right cerebral hemispheres, allowing communication between them.",
          },
          {
            id: "nb-10",
            question: "The hypothalamus regulates:",
            options: ["Voluntary movement", "Homeostasis and hormones", "Visual processing", "Hearing"],
            correctAnswer: 1,
            explanation: "The hypothalamus regulates homeostasis, including body temperature, hunger, thirst, sleep, and hormone release via the pituitary gland.",
          },
        ],
      },
      {
        id: "nervous-peripheral",
        title: "Peripheral Nervous System",
        description: "Learn about nerves, plexuses, and reflexes.",
        questions: [
          {
            id: "np-1",
            question: "The largest nerve in the body is the:",
            options: ["Femoral nerve", "Sciatic nerve", "Vagus nerve", "Tibial nerve"],
            correctAnswer: 1,
            explanation: "The sciatic nerve is the largest nerve in the body, running from the lower back through the hip and down the back of each leg.",
          },
          {
            id: "np-2",
            question: "The brachial plexus innervates the:",
            options: ["Lower limb", "Upper limb", "Trunk", "Head"],
            correctAnswer: 1,
            explanation: "The brachial plexus is a network of nerves formed by spinal nerves C5-T1 that innervates the upper limb.",
          },
          {
            id: "np-3",
            question: "The vagus nerve is cranial nerve number:",
            options: ["VII", "IX", "X", "XII"],
            correctAnswer: 2,
            explanation: "The vagus nerve is cranial nerve X (10). It is the longest cranial nerve and innervates organs of the thorax and abdomen.",
          },
          {
            id: "np-4",
            question: "A reflex arc requires a minimum of how many neurons?",
            options: ["1", "2", "3", "4"],
            correctAnswer: 1,
            explanation: "The simplest reflex arc (monosynaptic) requires 2 neurons: a sensory (afferent) neuron and a motor (efferent) neuron.",
          },
          {
            id: "np-5",
            question: "The sympathetic nervous system is associated with:",
            options: ["Rest and digest", "Fight or flight", "Voluntary movement", "Sensory processing"],
            correctAnswer: 1,
            explanation: "The sympathetic nervous system activates the 'fight or flight' response, increasing heart rate, dilating pupils, and redirecting blood flow to muscles.",
          },
          {
            id: "np-6",
            question: "Carpal tunnel syndrome compresses which nerve?",
            options: ["Ulnar nerve", "Radial nerve", "Median nerve", "Musculocutaneous nerve"],
            correctAnswer: 2,
            explanation: "Carpal tunnel syndrome involves compression of the median nerve as it passes through the carpal tunnel in the wrist.",
          },
          {
            id: "np-7",
            question: "The lumbar plexus is formed by spinal nerves:",
            options: ["T12-L4", "L1-L4", "L1-S3", "L4-S3"],
            correctAnswer: 1,
            explanation: "The lumbar plexus is formed by the ventral rami of spinal nerves L1-L4, with a contribution from T12.",
          },
          {
            id: "np-8",
            question: "The parasympathetic nervous system is also called:",
            options: ["Somatic system", "Craniosacral division", "Thoracolumbar division", "Enteric system"],
            correctAnswer: 1,
            explanation: "The parasympathetic nervous system is called the craniosacral division because its preganglionic neurons originate from the brainstem (cranial) and sacral spinal cord.",
          },
          {
            id: "np-9",
            question: "Sensory neurons are also called:",
            options: ["Efferent neurons", "Afferent neurons", "Interneurons", "Motor neurons"],
            correctAnswer: 1,
            explanation: "Sensory neurons are called afferent neurons because they carry information toward (afferent = arriving) the central nervous system.",
          },
          {
            id: "np-10",
            question: "The myelin sheath is produced by which cells in the PNS?",
            options: ["Astrocytes", "Oligodendrocytes", "Schwann cells", "Microglia"],
            correctAnswer: 2,
            explanation: "In the peripheral nervous system, Schwann cells produce the myelin sheath that insulates nerve fibers and speeds up signal transmission.",
          },
        ],
      },
    ],
  },
  {
    id: "respiratory",
    title: "Respiratory System",
    description:
      "Understand the airways, lungs, and mechanics of breathing.",
    icon: "Wind",
    questionCount: 20,
    difficulty: "Beginner",
    color: "hsl(262, 83%, 58%)",
    quizzes: [
      {
        id: "respiratory-airways",
        title: "Airways and Lungs",
        description: "Identify the structures of the respiratory system.",
        questions: [
          {
            id: "ra-1",
            question: "The trachea is commonly known as the:",
            options: ["Voice box", "Windpipe", "Food pipe", "Bronchus"],
            correctAnswer: 1,
            explanation: "The trachea is commonly known as the windpipe. It is a tube about 10-12 cm long that connects the larynx to the bronchi.",
          },
          {
            id: "ra-2",
            question: "Gas exchange in the lungs occurs in the:",
            options: ["Bronchi", "Bronchioles", "Alveoli", "Trachea"],
            correctAnswer: 2,
            explanation: "Gas exchange occurs in the alveoli, tiny air sacs surrounded by capillaries. Oxygen diffuses into the blood while CO2 diffuses out.",
          },
          {
            id: "ra-3",
            question: "How many lobes does the right lung have?",
            options: ["2", "3", "4", "5"],
            correctAnswer: 1,
            explanation: "The right lung has 3 lobes (superior, middle, and inferior), while the left lung has only 2 lobes to accommodate the heart.",
          },
          {
            id: "ra-4",
            question: "The larynx houses the:",
            options: ["Olfactory receptors", "Vocal cords", "Taste buds", "Eustachian tubes"],
            correctAnswer: 1,
            explanation: "The larynx (voice box) houses the vocal cords and is located between the pharynx and trachea.",
          },
          {
            id: "ra-5",
            question: "The epiglottis prevents:",
            options: ["Nosebleeds", "Food from entering the trachea", "Air from entering the stomach", "Mucus buildup"],
            correctAnswer: 1,
            explanation: "The epiglottis is a flap of cartilage that covers the tracheal opening during swallowing, preventing food and liquid from entering the airways.",
          },
          {
            id: "ra-6",
            question: "The pleura is a membrane that surrounds the:",
            options: ["Heart", "Lungs", "Brain", "Kidneys"],
            correctAnswer: 1,
            explanation: "The pleura is a double-layered membrane that surrounds each lung. The pleural fluid between the layers reduces friction during breathing.",
          },
          {
            id: "ra-7",
            question: "The bronchial tree begins at the:",
            options: ["Pharynx", "Larynx", "Trachea bifurcation", "Alveoli"],
            correctAnswer: 2,
            explanation: "The bronchial tree begins where the trachea bifurcates (splits) into the left and right main bronchi, then branches into progressively smaller airways.",
          },
          {
            id: "ra-8",
            question: "Surfactant in the lungs prevents:",
            options: ["Infection", "Alveolar collapse", "Blood clotting", "Mucus production"],
            correctAnswer: 1,
            explanation: "Surfactant is a substance produced by type II alveolar cells that reduces surface tension, preventing alveoli from collapsing during exhalation.",
          },
          {
            id: "ra-9",
            question: "The nasal septum divides the:",
            options: ["Mouth", "Throat", "Nasal cavity", "Sinuses"],
            correctAnswer: 2,
            explanation: "The nasal septum is a wall of bone and cartilage that divides the nasal cavity into left and right halves.",
          },
          {
            id: "ra-10",
            question: "Cilia in the respiratory tract function to:",
            options: ["Absorb oxygen", "Move mucus and trapped particles", "Produce surfactant", "Regulate temperature"],
            correctAnswer: 1,
            explanation: "Cilia are tiny hair-like structures that beat in coordinated waves to move mucus and trapped particles (dust, bacteria) out of the airways.",
          },
        ],
      },
      {
        id: "respiratory-mechanics",
        title: "Breathing Mechanics",
        description: "Understand the mechanics of ventilation and gas exchange.",
        questions: [
          {
            id: "rm-1",
            question: "During inspiration, the diaphragm:",
            options: ["Relaxes and moves up", "Contracts and moves down", "Stays stationary", "Contracts and moves up"],
            correctAnswer: 1,
            explanation: "During inspiration, the diaphragm contracts and flattens (moves downward), increasing the volume of the thoracic cavity and drawing air into the lungs.",
          },
          {
            id: "rm-2",
            question: "Normal quiet expiration is primarily a:",
            options: ["Active process", "Passive process", "Voluntary process", "Reflex process"],
            correctAnswer: 1,
            explanation: "Normal quiet expiration is primarily passive, resulting from elastic recoil of the lungs and relaxation of the diaphragm and external intercostals.",
          },
          {
            id: "rm-3",
            question: "The volume of air in a normal breath is called:",
            options: ["Vital capacity", "Tidal volume", "Residual volume", "Total lung capacity"],
            correctAnswer: 1,
            explanation: "Tidal volume is the amount of air inhaled or exhaled during normal, quiet breathing, approximately 500 mL in adults.",
          },
          {
            id: "rm-4",
            question: "Oxygen is primarily transported in the blood by:",
            options: ["Plasma", "White blood cells", "Hemoglobin", "Platelets"],
            correctAnswer: 2,
            explanation: "About 98.5% of oxygen is transported bound to hemoglobin in red blood cells. Only about 1.5% is dissolved in plasma.",
          },
          {
            id: "rm-5",
            question: "The respiratory center is located in the:",
            options: ["Cerebrum", "Cerebellum", "Medulla oblongata and pons", "Hypothalamus"],
            correctAnswer: 2,
            explanation: "The respiratory center is located in the medulla oblongata and pons of the brainstem, controlling the rate and depth of breathing.",
          },
          {
            id: "rm-6",
            question: "Residual volume is the air that:",
            options: ["Can be forcefully exhaled", "Remains after maximal exhalation", "Is inhaled during exercise", "Fills the dead space"],
            correctAnswer: 1,
            explanation: "Residual volume is the amount of air remaining in the lungs after maximum exhalation, approximately 1,200 mL. It prevents the lungs from collapsing.",
          },
          {
            id: "rm-7",
            question: "Carbon dioxide is primarily transported in the blood as:",
            options: ["Dissolved CO2", "Bicarbonate ions", "Bound to hemoglobin", "In white blood cells"],
            correctAnswer: 1,
            explanation: "About 70% of CO2 is transported as bicarbonate ions (HCO3-) in the plasma, about 23% bound to hemoglobin, and 7% dissolved in plasma.",
          },
          {
            id: "rm-8",
            question: "Vital capacity equals:",
            options: [
              "Tidal volume + residual volume",
              "Inspiratory reserve + tidal volume + expiratory reserve",
              "Total lung capacity - tidal volume",
              "Residual volume + expiratory reserve",
            ],
            correctAnswer: 1,
            explanation: "Vital capacity is the maximum amount of air that can be exhaled after a maximum inhalation, equal to the sum of inspiratory reserve volume, tidal volume, and expiratory reserve volume.",
          },
          {
            id: "rm-9",
            question: "Boyle's law states that at constant temperature:",
            options: [
              "Volume and pressure are directly proportional",
              "Volume and pressure are inversely proportional",
              "Temperature and volume are directly proportional",
              "Pressure remains constant",
            ],
            correctAnswer: 1,
            explanation: "Boyle's law states that at constant temperature, the volume of a gas is inversely proportional to its pressure. This principle underlies pulmonary ventilation.",
          },
          {
            id: "rm-10",
            question: "The Hering-Breuer reflex prevents:",
            options: ["Hyperventilation", "Overinflation of the lungs", "Carbon dioxide buildup", "Oxygen toxicity"],
            correctAnswer: 1,
            explanation: "The Hering-Breuer reflex is a protective mechanism that prevents overinflation of the lungs by inhibiting inspiration when the lungs are sufficiently stretched.",
          },
        ],
      },
    ],
  },
];

export function getCategoryById(id: string): QuizCategory | undefined {
  return categories.find((c) => c.id === id);
}

export function getQuizById(
  categoryId: string,
  quizId: string
): Quiz | undefined {
  const category = getCategoryById(categoryId);
  return category?.quizzes.find((q) => q.id === quizId);
}
