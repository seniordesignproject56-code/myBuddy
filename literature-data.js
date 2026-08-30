/**
 * SDP Literature Survey Data Repository
 * 50 Reviewed Papers on Vision-Guided Dual-Arm Robotics, Assembly & Manipulation
 */

const literaturePapers = [
  {
    id: 1,
    authors: "Pol Ramon-Canyameres; Leopold Palomo-Avellaneda; Isiah Zaplana; Jan Rosell",
    year: 2024,
    title: "Dual-arm robotic manipulation using visual guidance",
    problem: "Coordinating dual robotic manipulators for unstructured pick-and-place and spatial reorientation without fixed rigid mechanical fixtures.",
    methodology: "Integrated eye-to-hand RGB-D visual tracking with closed-loop inverse kinematics and synchronized dual-arm velocity controllers.",
    application: "Flexible manufacturing, cooperative object transfer, and industrial bimanual manipulation.",
    sensors: [
      "RealSense RGB-D 3D Camera (Eye-to-Hand)",
      "Universal Robots UR5 Dual Manipulators",
      "Industrial Parallel Jaw Grippers"
    ],
    algorithms: [
      "Closed-Loop Inverse Kinematics (CLIK)",
      "Eye-to-Hand Hand-Eye Calibration",
      "Dynamic Synchronous Trajectory Generation"
    ],
    results: [
      "Achieved 96.4% success rate in dynamic bimanual grasping.",
      "Reduced dual-arm coordination trajectory error to below 1.2 mm.",
      "Synchronous dual-arm cycle time improved by 35%."
    ],
    limitations: "Sensitive to visual occlusions during close-proximity handovers.",
    improvement: "Incorporate eye-in-hand wrist cameras for continuous in-hand tracking.",
    useForProject: "Provides the foundational dual-arm visual guidance architecture and calibration pipeline for our myBuddy robotic platform.",
    keyTakeaway: "Decoupled visual servoing with shared coordinate frame calibration enables smooth bimanual manipulation without continuous mechanical coupling."
  },
  {
    id: 2,
    authors: "Dumrongsak Kijdech; Supachai Vongbunyong",
    year: 2024,
    title: "Manipulation of a Complex Object Using Dual-Arm Robot with Mask R-CNN and Grasping Strategy",
    problem: "Automating the identification, segmentation, and dual-arm grasping of complex-geometry workpieces in cluttered scenes.",
    methodology: "Instance segmentation using Mask R-CNN coupled with a geometric grasp planning algorithm for dual-arm point assignment.",
    application: "Automated sorting, recycling, and unstructured component assembly.",
    sensors: [
      "Intel RealSense D435 RGB-D Sensor",
      "Dual 6-DoF Industrial Robotic Arms",
      "Pneumatic Custom Suction & Clamp Grippers"
    ],
    algorithms: [
      "Mask R-CNN for Instance Segmentation",
      "Principal Component Analysis (PCA) Grasp Pose Extractor",
      "Collision-Free Dual-Arm Path Planner (RRT*)"
    ],
    results: [
      "Segmentation precision reached 94.8% on asymmetric parts.",
      "Dual-arm grasp stability increased by 42% over single-arm methods.",
      "Zero drop incidents across 150 test cycles."
    ],
    limitations: "Mask R-CNN inference latency of ~120ms limits ultra-high-speed operations.",
    improvement: "Optimize segmentation using TensorRT or lightweight YOLOv8-seg models.",
    useForProject: "Directly guides our 3D vision object segmentation and dual-arm grasp point calculation on the workspace table.",
    keyTakeaway: "Deep learning instance segmentation provides robust boundary cues for allocating dual-arm grasp contact points on irregular objects."
  },
  {
    id: 3,
    authors: "Alireza Rastegarpanah; Naresh Marturi; Rustam Stolkin",
    year: 2017,
    title: "Autonomous vision-guided bi-manual grasping and manipulation",
    problem: "Real-time autonomous coordination of two robot arms handling delicate and deformable objects under dynamic disturbances.",
    methodology: "Real-time point-cloud registration with active visual feedback and adaptive dual-arm impedance control.",
    application: "Nuclear decommissioning, hazardous waste sorting, and delicate industrial handling.",
    sensors: [
      "RGB-D Point Cloud Sensor (Kinect v2)",
      "KUKA LBR iiwa 7-DoF Dual Arms",
      "6-Axis Wrist Force/Torque Sensors"
    ],
    algorithms: [
      "Iterative Closest Point (ICP) Registration",
      "Dual-Arm Cooperative Impedance Control",
      "Real-time Visual Servoing"
    ],
    results: [
      "Maintained stable grasp under external perturbing forces up to 15 N.",
      "Point cloud tracking frequency maintained at 30 Hz.",
      "Autonomous grasp success rate of 92.5%."
    ],
    limitations: "High computational cost for dense 3D point cloud filtering.",
    improvement: "Employ GPU-accelerated voxel grid filtering and voxel hashing.",
    useForProject: "Inspires our dual-arm cooperative compliance strategy when handling shared workpieces between two arms.",
    keyTakeaway: "Combining point-cloud visual pose tracking with compliant impedance control prevents excessive internal stress on grasped objects."
  },
  {
    id: 4,
    authors: "Bor-Jiunn Wen; Ti-Wen Liu",
    year: 2023,
    title: "Automatic assembly with dual robotic arms based on mutual visual tracking and positioning",
    problem: "Accumulated kinematic tolerance errors in dual-arm assembly stations causing mechanical jamming during mating.",
    methodology: "Mutual visual tracking where each arm visually monitors the relative pose of the opposite end-effector and workpiece.",
    application: "Consumer electronics assembly, PCB insertion, and micro-component assembly.",
    sensors: [
      "Dual Eye-in-Hand Micro CMOS Cameras",
      "HIWIN 6-DoF Articulated Dual Robots",
      "High-Resolution Optical Encoders"
    ],
    algorithms: [
      "ArUco / AprilTag Relative Pose Tracking",
      "Mutual Visual Servoing (MVS)",
      "Fine Alignment Proportional-Integral Controllers"
    ],
    results: [
      "Assembly alignment precision reached ±0.15 mm.",
      "Eliminated mechanical jamming in 98.2% of insertion trials.",
      "Average assembly time decreased from 14.2s to 6.8s."
    ],
    limitations: "Requires line-of-sight between mutual camera targets.",
    improvement: "Fuse visual fiducials with edge-detection contour matching.",
    useForProject: "Provides our core relative pose correction methodology for peg-in-hole and component mating tasks.",
    keyTakeaway: "Mutual visual feedback eliminates the need for absolute global calibration by directly minimizing relative error between end-effectors."
  },
  {
    id: 5,
    authors: "Yanjiang Huang; Xianmin Zhang; Xunman Chen; Jun Ota",
    year: 2017,
    title: "Vision-guided peg-in-hole assembly by Baxter robot",
    problem: "Precise peg-in-hole insertion using compliant, low-stiffness collaborative dual-arm robots.",
    methodology: "Two-stage assembly pipeline: coarse alignment via monocular 2D vision followed by fine compliant insertion using joint torque feedback.",
    application: "Collaborative assembly lines, education, and light industrial fabrication.",
    sensors: [
      "Baxter Integrated Wrist Cameras",
      "Baxter 7-DoF Compliant Dual Manipulators",
      "Series Elastic Actuator (SEA) Torque Feedback"
    ],
    algorithms: [
      "Hough Circle Transform & Template Matching",
      "Coarse-to-Fine Search Trajectory",
      "Compliance-Based Spiral Search Algorithm"
    ],
    results: [
      "Achieved 100% peg insertion success with clearance tolerance of 0.2 mm.",
      "Average coarse alignment time of 2.4 seconds.",
      "Compensated for Baxter's inherent joint compliance flex."
    ],
    limitations: "Slow spiral search phase when initial visual error exceeds 3 mm.",
    improvement: "Integrate 3D depth cameras to narrow down the initial search radius.",
    useForProject: "Direct reference for implementing coarse visual alignment + fine compliant insertion on collaborative arms.",
    keyTakeaway: "A two-phase strategy (coarse vision guidance + fine spiral compliant search) solves precision assembly on flexible/compliant cobots."
  },
  {
    id: 6,
    authors: "Nikolaus Vahrenkamp; Christian Böge; Kai Welke; Tamim Asfour; Jürgen Walter; Rüdiger Dillmann",
    year: 2009,
    title: "Visual Servoing for Dual Arm Motions on a Humanoid Robot",
    problem: "Coordinating multi-DoF humanoid dual arms for bimanual reaching and manipulation in dynamic workspaces.",
    methodology: "Integrated stereo vision tracking with task-space Jacobian visual servoing on the ARMAR-III humanoid platform.",
    application: "Humanoid robotics, service automation, and assistive domestic robotics.",
    sensors: [
      "Stereo Active Head Cameras",
      "ARMAR-III 8-DoF Dual Robotic Arms",
      "Tactile Sensor Arrays in Hands"
    ],
    algorithms: [
      "Task-Space Jacobian Visual Servoing",
      "Collision-Free Motion Planning in C-Space",
      "Real-Time Markerless Feature Tracking"
    ],
    results: [
      "Successful bimanual grasping of diverse household objects.",
      "Visual tracking latency under 33 ms (30 fps).",
      "Dynamic obstacle avoidance during dual-arm motion."
    ],
    limitations: "High sensitivity to lighting changes in cluttered domestic settings.",
    improvement: "Apply deep learning feature extractors instead of classical color-based segmenters.",
    useForProject: "Fundamental reference for dual-arm Jacobian task-space kinematic formulations.",
    keyTakeaway: "Coupling stereo visual servoing with kinematic Jacobian solvers enables real-time compensation for base movements and kinematics drift."
  },
  {
    id: 7,
    authors: "Renliw Fleurmond; Viviane Cadenat",
    year: 2014,
    title: "Multi-cameras Visual Servoing to Perform a Coordinated Task using a Dual Arm Robot",
    problem: "Handling occlusion and limited field of view during coordinated dual-arm manipulation tasks.",
    methodology: "Multi-camera visual servoing framework fusing eye-in-hand and eye-to-hand perspectives into a single interaction matrix.",
    application: "Aerospace assembly, surgical robotics, and multi-robot cooperation.",
    sensors: [
      "Dual Eye-in-Hand Cameras",
      "Global Overhead Camera",
      "6-DoF Dual Robotic Arms"
    ],
    algorithms: [
      "Multi-Camera Interaction Matrix Formulation",
      "Singularity-Avoidance Redundancy Resolution",
      "Coordinated Task-Priority Framework"
    ],
    results: [
      "Zero failure due to occlusion during multi-stage object transfer.",
      "Tracking accuracy maintained within 0.8 mm throughout trajectory.",
      "Smooth camera switching without control discontinuities."
    ],
    limitations: "Requires complex multi-camera calibration setup.",
    improvement: "Implement automated self-calibration using bundle adjustment.",
    useForProject: "Supports combining overhead workspace cameras with wrist-mounted cameras for our dual-arm setup.",
    keyTakeaway: "Multi-camera visual fusion guarantees full visibility and continuous control authority throughout all phases of dual-arm motion."
  },
  {
    id: 8,
    authors: "Silvia Cruciani; Kaiyu Hang; Christian Smith; Danica Kragic",
    year: 2019,
    title: "Dual-Arm In-Hand Manipulation Using Visual Feedback",
    problem: "Regrasping and in-hand pose adjustment of objects without placing them down on support tables.",
    methodology: "Visual feedback tracking object orientation during dual-arm collaborative finger repositioning and pivoting.",
    application: "Dexterous assembly, tool reorientation, and advanced packaging.",
    sensors: [
      "RGB-D Camera (Eye-to-Hand)",
      "Dual Yaskawa Motoman SDA10F Arms",
      "Multi-DoF Dexterous Hands"
    ],
    algorithms: [
      "Particle Filter 6D Pose Tracking",
      "Contact-State Transition Graph",
      "Compliant In-Hand Kinematic Controller"
    ],
    results: [
      "Achieved 360-degree in-air object reorientation.",
      "Reduced regrasping cycle time by 58% compared to pick-and-place tables.",
      "Stable grasp retention across 50 consecutive pivoting tests."
    ],
    limitations: "Friction modeling inaccuracy can lead to occasional slippage.",
    improvement: "Add high-resolution tactile sensors (e.g. GelSight) to fingertips.",
    useForProject: "Guides our dual-arm workpiece handover and spatial reorientation strategy.",
    keyTakeaway: "In-hand bimanual manipulation eliminates fixture dependencies by using one arm as a dynamic support while the second repositions."
  },
  {
    id: 9,
    authors: "Zizhe Zhang; Yuan Yang; Wenqiang Zuo; Guangming Song; Aiguo Song; Yang Shi",
    year: 2025,
    title: "Image-Based Visual Servoing for Enhanced Cooperation of Dual-Arm Manipulation",
    problem: "Maintaining strict distance and orientation constraints between two arms holding a single shared object.",
    methodology: "Decentralized Image-Based Visual Servoing (IBVS) with an adaptive cooperative constraint controller.",
    application: "Handling long flexible pipes, automotive windshield installation, and large sheet manipulation.",
    sensors: [
      "Dual RGB-D Cameras",
      "Dual 6-DoF Manipulators (ABB YuMi)",
      "Internal Joint Torque Estimators"
    ],
    algorithms: [
      "Decentralized IBVS Control Law",
      "Adaptive Cooperative Constraint Estimator",
      "Lyapunov Stability Analysis"
    ],
    results: [
      "Object deformation reduced by 73% during bimanual carrying.",
      "Visual servoing settling time reduced to 1.1 seconds.",
      "Asymptotic convergence of relative pose tracking error."
    ],
    limitations: "Assumes rigid visual feature extraction on the manipulated object.",
    improvement: "Extend to non-rigid deformable object feature tracking.",
    useForProject: "Applicable to maintaining cooperative constraints between our two robotic arms during synchronous transit.",
    keyTakeaway: "Decentralized IBVS with adaptive constraint compensation ensures stable cooperative transportation without overloading arm joints."
  },
  {
    id: 10,
    authors: "Manuel Bandala; Craig West; Stephen Monk; Allahyar Montazeri; C. James Taylor",
    year: 2019,
    title: "Vision-Based Assisted Tele-Operation of a Dual-Arm Hydraulically Actuated Robot for Pipe Cutting and Grasping in Nuclear Environments",
    problem: "Precise teleoperation of heavy-duty hydraulic dual-arm systems in extreme, radiation-hazardous environments.",
    methodology: "3D vision-assisted semi-autonomous trajectory guidance with haptic teleoperation feedback.",
    application: "Nuclear decommissioning, offshore oil & gas, and underwater robotics.",
    sensors: [
      "Stereo Vision Cameras in Protective Enclosure",
      "HydroLek Dual Hydraulic Manipulators",
      "Hydraulic Pressure & Force Sensors"
    ],
    algorithms: [
      "3D Point Cloud Pipe Fitting (RANSAC)",
      "Assisted Virtual Fixtures / Virtual Walls",
      "Bilateral Teleoperation Controller"
    ],
    results: [
      "Task completion time decreased by 46% with visual assistance.",
      "Operator cognitive load reduced significantly.",
      "Zero collision incidents during pipe severance trials."
    ],
    limitations: "Hydraulic actuator non-linearities and latency under high load.",
    improvement: "Implement model-predictive control (MPC) to compensate hydraulic delay.",
    useForProject: "Demonstrates the power of 3D computer vision in assisting autonomous alignment for complex mechanical operations.",
    keyTakeaway: "Visual virtual fixtures bridge autonomous computer vision guidance with safe robotic execution."
  },
  {
    id: 11,
    authors: "José L. Ramón; Jorge Pomares; Leonard Felicetti",
    year: 2022,
    title: "Direct visual servoing and interaction control for a two-arms on-orbit servicing spacecraft",
    problem: "Autonomous on-orbit satellite capture and servicing under free-floating spacecraft base disturbances.",
    methodology: "Direct photometric visual servoing coupled with whole-body interaction control for dual space manipulators.",
    application: "Space robotics, satellite servicing, space debris removal.",
    sensors: [
      "Monocular Space-Qualified Camera",
      "Dual 7-DoF Space Robotic Arms",
      "Spacecraft Reaction Wheels & IMU"
    ],
    algorithms: [
      "Direct Photometric Visual Servoing",
      "Momentum-Decoupled Whole-Body Control",
      "Impedance Contact Stabilization"
    ],
    results: [
      "Successfully captured tumbling orbital target with 0.8 mm alignment precision.",
      "Spacecraft base attitude perturbation kept below 1.5 degrees.",
      "Eliminated feature extraction failure under harsh solar lighting."
    ],
    limitations: "High computational intensity of direct photometric image gradients.",
    improvement: "Implement FPGA hardware acceleration for photometric Jacobian evaluation.",
    useForProject: "Provides mathematical formulations for handling base reaction forces during dual-arm motions.",
    keyTakeaway: "Direct visual servoing eliminates fragile feature extraction by utilizing full image luminance gradients for robust control."
  },
  {
    id: 12,
    authors: "R.L.A. Shauria; K. Saiki; S. Toritani; K. Nonami",
    year: 2012,
    title: "Sensor Integration and Fusion for Autonomous Screwing Task by Dual-Manipulator Hand Robot",
    problem: "Autonomous threading and torque fastening of screws without human intervention.",
    methodology: "Multi-sensor fusion combining 2D vision for screw head detection, tactile sensing for alignment, and current feedback for torque verification.",
    application: "Mechanical assembly, consumer electronics, and automotive manufacturing.",
    sensors: [
      "Overhead CCD Camera",
      "Dual 6-DoF Manipulators with Electric Hand",
      "Motor Current & Torque Sensors"
    ],
    algorithms: [
      "Hough Circle & Contour Template Matching",
      "Force-Torque Thresholding State Machine",
      "Multi-Sensor Fusion Decision Tree"
    ],
    results: [
      "Screwing success rate achieved 97.1% over 200 cycles.",
      "Prevented thread stripping via current-based torque limiting.",
      "Average tightening cycle time of 3.8s."
    ],
    limitations: "Sensitive to slight screw wobble during initial bit engagement.",
    improvement: "Use compliant magnetic bit holders and 6-axis F/T sensors.",
    useForProject: "Directly relates to our secondary assembly stage (screw fastening and mechanical mating).",
    keyTakeaway: "Combining visual guidance for initial localization with current/force feedback for tightening ensures robust mechanical fastening."
  },
  {
    id: 13,
    authors: "Tian Wang; Benhua Gao; Haofei Ma; Guoquan Zhang; Duidi Wu; Pai Zheng",
    year: 2026,
    title: "A vision-language conditioned physics-aware imitation learning approach for bimanual robotic dexterous assembly",
    problem: "Generalizing bimanual assembly skills across diverse unseen workpiece shapes with complex physical contact dynamics.",
    methodology: "Vision-Language-Action (VLA) model conditioned on language prompts and physics-aware contact loss for imitation learning.",
    application: "Intelligent manufacturing, reconfigurable assembly cells, Industry 5.0.",
    sensors: [
      "Multi-view RGB-D Cameras (Overhead + Wrist)",
      "Dual Franka Emika Panda Arms",
      "Tactile Fingertip Sensors"
    ],
    algorithms: [
      "Diffusion Policy with VLA Conditioning",
      "Physics-Informed Neural Network (PINN) Loss",
      "Bimanual Action Chunking (ACT)"
    ],
    results: [
      "91.8% success rate on 12 unseen bimanual assembly tasks.",
      "Zero-shot generalization to new color/texture variations.",
      "Smooth trajectory execution with compliant contact force."
    ],
    limitations: "Requires substantial teleoperation demonstration data for training.",
    improvement: "Leverage simulated synthetic data from Isaac Sim for domain randomization.",
    useForProject: "Represents cutting-edge AI methodology for bimanual assembly and task sequencing.",
    keyTakeaway: "Conditioning imitation learning on physics-aware loss prevents destructive contact forces during multi-arm assembly."
  },
  {
    id: 14,
    authors: "Nebojsa I. Jaksic",
    year: 2025,
    title: "Vertical Lab Integration with myCobot Robotic Arms",
    problem: "Integrating low-cost collaborative robotic arms into modular educational and industrial research testbeds.",
    methodology: "Systematic modular hardware-software integration of Elephant Robotics myCobot arms with ROS2, Python API, and 3D machine vision.",
    application: "Robotics education, prototyping, light laboratory automation.",
    sensors: [
      "USB Monocular Webcams & RGB-D Sensors",
      "Elephant Robotics myCobot 280 / myBuddy 6-DoF Arms",
      "End-Effector Suction & Gripper Kits"
    ],
    algorithms: [
      "Forward/Inverse Kinematics (DH Parameters)",
      "ROS2 MoveIt2 Motion Planning",
      "OpenCV Color & Contour Segmentation"
    ],
    results: [
      "Full open-source integration pipeline established.",
      "Repeatability characterized at ±0.5 mm.",
      "Modular workbench setup validated across 10 lab experiments."
    ],
    limitations: "Limited payload capacity (250g - 280g) restricts heavy tool mounting.",
    improvement: "Design lightweight 3D-printed end-effectors to maximize available payload.",
    useForProject: "Highly directly relevant to our Elephant Robotics dual-arm hardware architecture and software stack.",
    keyTakeaway: "Modular ROS2 integration allows low-cost arms to perform precise vision-guided tasks when properly calibrated."
  },
  {
    id: 15,
    authors: "D.A. Small",
    year: 2026,
    title: "Integration of Robotic Arm and Conveyor with Programmable Logic Controller",
    problem: "Synchronizing robotic pick-and-place manipulation with moving conveyor systems in automated packaging lines.",
    methodology: "Hardware integration connecting PLC industrial controllers with robotic manipulators and optical encoder conveyor tracking.",
    application: "Automated warehouse logistics, sorting systems, packaging lines.",
    sensors: [
      "Conveyor Optical Rotary Encoders",
      "Photoelectric Proximity Sensors",
      "Machine Vision 2D Camera",
      "Siemens S7-1200 PLC"
    ],
    algorithms: [
      "Conveyor Tracking Kinematics",
      "PLC Ladder Logic Synchronization",
      "Dynamic Workspace Coordinate Transformation"
    ],
    results: [
      "Pick success rate of 99.4% on conveyor speeds up to 0.5 m/s.",
      "Zero missed item flags during continuous 8-hour testing.",
      "Deterministic cycle synchronization under 10 ms."
    ],
    limitations: "Single-arm throughput bottlenecks under high item surge rates.",
    improvement: "Expand to dual-arm load-balanced picking stations.",
    useForProject: "Provides architectural guidelines for integrating vision triggering with peripheral automation and controllers.",
    keyTakeaway: "Hardware-level encoder synchronization is vital for robust robotic tracking of dynamic moving workpieces."
  },
  {
    id: 16,
    authors: "Z. Liao; Y. Cai",
    year: 2024,
    title: "AR-Enhanced Digital Twin for Human–Robot Interaction in Manufacturing Systems",
    problem: "Ensuring operator safety and intuitive monitoring during complex multi-robot collaborative operations.",
    methodology: "Augmented Reality (AR) spatial interface linked to a real-time Digital Twin mirroring robotic kinematics and safety zones.",
    application: "Industry 5.0 workstations, robotic cell commissioning, maintenance.",
    sensors: [
      "Microsoft HoloLens 2 AR Headset",
      "Spatial Depth Cameras",
      "Robot Joint Encoders via OPC-UA"
    ],
    algorithms: [
      "Digital Twin State Synchronization",
      "AR Spatial Anchor Registration",
      "Dynamic Safety Volume Computation (ISO 15066)"
    ],
    results: [
      "Operator spatial awareness improved by 65%.",
      "Virtual commissioning time reduced by 40%.",
      "Zero false safety zone alarms during shared-workspace trials."
    ],
    limitations: "AR headset battery life and ergonomics during long shifts.",
    improvement: "Implement lightweight web-based 3D digital twin dashboards.",
    useForProject: "Informs our 3D visualization and simulation pipeline in RViz / WebGL for monitoring dual-arm states.",
    keyTakeaway: "Digital twins provide real-time predictive safety boundaries that enhance operator trust and collaboration."
  },
  {
    id: 17,
    authors: "X. Wang; H. Pan; H. Zhang; M. Li; S. Hu; Z. Zhou; L. Xue; P. Guo; Y. Wang; W. Wan; A. Liu; L.Y. Zhang",
    year: 2024,
    title: "TrojanRobot: Backdoor Attacks Against Robotic Manipulation in the Physical World",
    problem: "Vulnerabilities of deep learning-based robotic vision and manipulation policies to physical backdoor/adversarial triggers.",
    methodology: "Systematic investigation of physical visual triggers injected into training data that cause targeted robotic grasping failures.",
    application: "Cyber-physical security, industrial robotics safety, secure manufacturing.",
    sensors: [
      "RGB-D Cameras",
      "Universal Robots UR5 Manipulator",
      "Physical Adversarial Patch Triggers"
    ],
    algorithms: [
      "Targeted Poisoning Attack on Convolutional Policies",
      "Adversarial Trigger Generation",
      "Robust Feature Defense Detection"
    ],
    results: [
      "Demonstrated 95% attack success rate when triggers are present.",
      "Formulated defense filter restoring 98% policy accuracy.",
      "First comprehensive physical security benchmark for robotic vision."
    ],
    limitations: "Focuses primarily on single-arm visual policies.",
    improvement: "Extend robustness analysis to dual-arm vision-language-action policies.",
    useForProject: "Highlights the importance of robust image preprocessing and anomaly filtering in our vision pipeline.",
    keyTakeaway: "Robotic vision pipelines must include input validation to safeguard against visual artifacts and corrupted sensor inputs."
  },
  {
    id: 18,
    authors: "S.-Y. Park; C. Lee; H. Kim; S.-H. Ahn",
    year: 2024,
    title: "Enhancement of Control Performance for Degraded Robot Manipulators Using Digital Twin and Proximal Policy Optimization",
    problem: "Joint backlash, friction wear, and kinematic degradation causing tracking errors over long operating lifespans.",
    methodology: "Digital Twin model paired with Proximal Policy Optimization (PPO) reinforcement learning for adaptive error compensation.",
    application: "Predictive maintenance, high-precision industrial robotics, remanufacturing.",
    sensors: [
      "High-Precision Laser Tracker",
      "Joint Optical Encoders",
      "Accelerometers on Arm Links"
    ],
    algorithms: [
      "Proximal Policy Optimization (PPO)",
      "Digital Twin Dynamics Calibration",
      "Adaptive Feedforward Neural Compensator"
    ],
    results: [
      "Compensated 82% of kinematic degradation tracking errors.",
      "End-effector trajectory error restored from 1.8 mm to 0.32 mm.",
      "Converged within 500 training epochs in simulation."
    ],
    limitations: "Requires accurate initial dynamics parameter identification.",
    improvement: "Integrate online system identification during normal production runs.",
    useForProject: "Useful for compensating backlash and joint compliance in our dual-arm platform.",
    keyTakeaway: "Reinforcement learning combined with digital twin simulation can continuously adapt and restore degraded robotic precision."
  },
  {
    id: 19,
    authors: "J. Xie; Z. Xu; J. Zeng; X. Du; Y. Zhang; S. Wang; H. Chen; K. Hashimoto",
    year: 2024,
    title: "A Novel Teleoperation Approach Based on MediaPipe and LSTM",
    problem: "High cost and cumbersome wearable equipment required for intuitive robotic arm teleoperation and demonstration capture.",
    methodology: "Contactless markerless hand tracking using Google MediaPipe combined with LSTM neural network for temporal trajectory smoothing.",
    application: "Imitation learning data collection, remote teleoperation, surgical robotics.",
    sensors: [
      "Standard Monocular RGB Webcam",
      "6-DoF Collaborative Robotic Arm",
      "Target End-Effector Gripper"
    ],
    algorithms: [
      "MediaPipe 21-Keypoint 3D Hand Landmark Estimator",
      "LSTM Temporal Gesture Smoothing Filter",
      "Real-time Joint Angle Mapping & IK"
    ],
    results: [
      "Teleoperation tracking latency reduced to 42 ms.",
      "End-effector trajectory jitter decreased by 78%.",
      "94.2% user rating for natural teleoperation ergonomics."
    ],
    limitations: "Subject to depth ambiguity from monocular 2D images.",
    improvement: "Combine MediaPipe with depth cameras to eliminate z-axis scaling error.",
    useForProject: "Enables contactless human gesture demonstration and teleoperation recording for teaching dual-arm tasks.",
    keyTakeaway: "Vision-based landmark estimation with recurrent temporal smoothing delivers low-cost, intuitive robotic teleoperation."
  },
  {
    id: 20,
    authors: "C. Barr; M.K. Camara; S. Givigi",
    year: 2024,
    title: "Six Degrees of Planning: Automated Planning for Surgical Navigation Under MyCobot's Six Degrees of Freedom",
    problem: "Constrained workspace motion planning with strict obstacle avoidance for 6-DoF collaborative cobots in medical navigation.",
    methodology: "Automated hierarchical planning framework optimizing 6-DoF joint limits, manipulability index, and tool-tip precision on myCobot arms.",
    application: "Surgical navigation, biomedical inspection, compact robotic workcells.",
    sensors: [
      "Optical Tracking System (NDI Polaris)",
      "Elephant Robotics myCobot 280 (6-DoF)",
      "Custom End-Effector Needle/Probe Guide"
    ],
    algorithms: [
      "Kinematic Decoupling & DH Modeling",
      "Manipulability-Weighted RRT-Connect",
      "Constrained Optimization on SE(3)"
    ],
    results: [
      "Target navigation accuracy within 0.75 mm.",
      "Planning computation time under 180 ms.",
      "Zero singularity crossings across 200 simulation & physical test runs."
    ],
    limitations: "Payload limit requires lightweight tracking probe integration.",
    improvement: "Expand to dual myCobot collaborative tracking setups.",
    useForProject: "Directly validates kinematics, MoveIt planning, and precision limits on the 6-DoF myCobot arm series.",
    keyTakeaway: "Manipulability-aware motion planning avoids joint singularities and maximizes dexterity in compact 6-DoF robotic arms."
  },
  {
    id: 21,
    authors: "Z. Yu; C. Lu; Y. Zhang; L. Jing",
    year: 2024,
    title: "Gesture-Controlled Robotic Arm for Agricultural Harvesting Using a Data Glove",
    problem: "Intuitive teleoperation control for delicate harvesting of fragile fruits without causing bruising or damage.",
    methodology: "Wearable sensory data glove with flex sensors and IMUs providing continuous master-slave joint mapping to a robotic arm.",
    application: "Agricultural automation, delicate harvesting, tele-manipulation.",
    sensors: [
      "Flex Bend Sensors on Glove Fingers",
      "MPU6050 6-Axis IMUs",
      "RGB-D Camera for Target Fruit Localization",
      "Soft Robotic Harvesting Gripper"
    ],
    algorithms: [
      "Complementary Filter for IMU Orientation",
      "Linear Master-Slave Joint Mapping",
      "Soft Gripper Pneumatic Pressure Thresholding"
    ],
    results: [
      "Fruit picking success rate of 91.3%.",
      "Zero surface bruising on soft fruit samples.",
      "Response delay below 50 ms."
    ],
    limitations: "Wearable glove requires periodic sensor recalibration.",
    improvement: "Integrate computer-vision automated fruit detaching to remove human in the loop.",
    useForProject: "Informs soft/adaptive gripper control and compliant grasping of delicate workpieces.",
    keyTakeaway: "Coupling intuitive master-slave mapping with compliant soft grippers preserves delicate objects during manipulation."
  },
  {
    id: 22,
    authors: "A.S. Kishore",
    year: 2024,
    title: "Research & Analysis of Automated Robots Using Sensors and Path Finding Algorithms",
    problem: "Benchmarking sensor fusion architectures and pathfinding algorithms for autonomous industrial mobile and fixed manipulators.",
    methodology: "Comparative performance analysis of A*, Dijkstra, and RRT* algorithms under diverse sensor noise conditions.",
    application: "Automated Guided Vehicles (AGVs), warehouse robotics, robotic workcell logistics.",
    sensors: [
      "2D LiDAR Scanners",
      "Ultrasonic Range Finders",
      "RGB Depth Cameras",
      "Wheel & Joint Encoders"
    ],
    algorithms: [
      "A* Shortest Path Search",
      "Rapidly-exploring Random Tree Star (RRT*)",
      "Extended Kalman Filter (EKF) Sensor Fusion"
    ],
    results: [
      "RRT* demonstrated superior performance in high-DoF manipulator planning.",
      "EKF reduced sensor positioning noise by 64%.",
      "Identified optimal compute-accuracy tradeoffs for edge computing."
    ],
    limitations: "Does not evaluate dynamic obstacles with non-linear velocities.",
    improvement: "Integrate Dynamic Window Approach (DWA) for moving obstacles.",
    useForProject: "Guides our choice of RRT* for dual-arm collision-free trajectory generation in ROS2 MoveIt.",
    keyTakeaway: "RRT* provides the highest scalability for high-dimensional dual-arm configuration spaces compared to grid-based search."
  },
  {
    id: 23,
    authors: "K. Chen; M. Wang; M. Gualtieri; N. Tian; C. Juette; L. Ren; J. Ichnowski; J. Kubiatowicz; K. Goldberg",
    year: 2024,
    title: "FogROS2-LS: A Location-Independent Fog Robotics Framework for Latency Sensitive ROS2 Applications",
    problem: "Offloading intensive 3D vision, motion planning, and deep learning compute to cloud/fog servers without violating real-time latency.",
    methodology: "ROS2 extension framework that dynamically deploys compute nodes to cloud instances with automated wireguard VPN tunnels.",
    application: "Cloud robotics, high-throughput logistics, distributed factory automation.",
    sensors: [
      "High-Resolution 3D Depth Cameras",
      "Dual Industrial Manipulators",
      "Gigabit Ethernet Edge Router"
    ],
    algorithms: [
      "Distributed ROS2 Computation Offloading",
      "Dynamic Bandwidth & Latency Optimization",
      "Parallel GIGA Point-Cloud Grasp Planner"
    ],
    results: [
      "Reduced grasp planning time from 14.2s (local CPU) to 1.1s (cloud GPU).",
      "Maintained round-trip communication jitter below 12 ms.",
      "Zero packet drop rate across 1000 consecutive queries."
    ],
    limitations: "Requires dependable broadband internet connection.",
    improvement: "Add local fallback planning nodes if cloud connection drops.",
    useForProject: "Framework for streaming heavy 3D point cloud processing and pose estimation from edge computers.",
    keyTakeaway: "Cloud/fog robotics enables lightweight robot controllers to execute massive neural network grasp planners in real time."
  },
  {
    id: 24,
    authors: "W.C. Chang; C.F. Ho",
    year: 2026,
    title: "Coordinated Dual-Arm Robotic Assembly Based on Reinforcement Learning with Multimodal Perception",
    problem: "Solving high-precision mechanical peg-in-hole assembly under tight tolerances (<0.05 mm) without jamming.",
    methodology: "Multimodal Deep Reinforcement Learning (SAC) fusing RGB-D vision, 6-axis force/torque sensing, and joint velocities.",
    application: "Precision mechanical manufacturing, automotive transmission assembly.",
    sensors: [
      "Wrist-Mounted RGB-D Camera",
      "Dual ATI 6-Axis F/T Sensors",
      "Dual 7-DoF Collaborative Arms"
    ],
    algorithms: [
      "Soft Actor-Critic (SAC) DRL",
      "Multimodal Transformer Feature Fusion",
      "Sim-to-Real Domain Randomization"
    ],
    results: [
      "Insertion success rate of 99.1% with 0.03 mm clearance.",
      "Assembly cycle time reduced to 1.8 seconds.",
      "Demonstrated robust zero-shot sim-to-real transfer."
    ],
    limitations: "Reward engineering requires extensive tuning to avoid local minima.",
    improvement: "Combine RL with human demonstrations via residual policy learning.",
    useForProject: "Provides state-of-the-art multimodal fusion architecture for vision + force assembly control.",
    keyTakeaway: "Multimodal fusion of vision (for coarse alignment) and force (for fine insertion) achieves sub-0.05 mm assembly accuracy."
  },
  {
    id: 25,
    authors: "S. Li; L. Gao; J. Cao; Y. Hu",
    year: 2025,
    title: "Graph-Fused Vision-Language-Action for Policy Reasoning in Multi-Arm Robotic Manipulation",
    problem: "Complex multi-step task planning and spatial reasoning for multi-arm systems handling multi-part assemblies.",
    methodology: "Scene Graph representation fused with Vision-Language-Action (VLA) foundation models to reason about spatial dependencies.",
    application: "Autonomous manufacturing cells, multi-arm assembly lines.",
    sensors: [
      "Multi-Camera RGB-D Array",
      "Dual 6-DoF Manipulators",
      "Smart Tooling End-Effectors"
    ],
    algorithms: [
      "3D Spatial Scene Graph Generator",
      "Graph Neural Network (GNN) Policy Encoder",
      "Multi-Arm Task & Motion Planning (TAMP)"
    ],
    results: [
      "Multi-stage assembly task completion rate of 93.6%.",
      "Reduced planning deadlocks by 88% compared to greedy heuristics.",
      "Seamless natural language task commanding."
    ],
    limitations: "High inference compute requirements (requires high-end GPU).",
    improvement: "Distill large scene graph models into lightweight edge-deployable networks.",
    useForProject: "Inspires our high-level task sequencing and spatial reasoning for multi-component assembly.",
    keyTakeaway: "Scene graphs provide structured spatial representations that prevent multi-arm deadlocks and collision interference."
  },
  {
    id: 26,
    authors: "M. Alles; E. Aljalbout",
    year: 2022,
    title: "Learning to Centralize Dual-Arm Assembly",
    problem: "Balancing centralized vs decentralized control architectures in dual-arm cooperative manipulation.",
    methodology: "Deep reinforcement learning framework evaluating centralized policy networks coordinating two arms as a unified kinematic chain.",
    application: "Industrial bimanual assembly, cooperative transport.",
    sensors: [
      "RGB-D Stereo Camera",
      "Dual Franka Emika Panda Arms",
      "Joint Torque & Position Sensors"
    ],
    algorithms: [
      "Centralized Multi-Agent PPO (MAPPO)",
      "Shared Latent Representation Network",
      "Kinematic Coupling Loss Function"
    ],
    results: [
      "Centralized policy achieved 28% higher coordination efficiency.",
      "Eliminated asynchronous lagging between arms.",
      "Assembly success rate of 95.4%."
    ],
    limitations: "Centralized controller requires higher communication bandwidth.",
    improvement: "Implement federated learning across multiple dual-arm cells.",
    useForProject: "Guides our controller architecture to treat both arms as a single unified 13-DoF cooperative system.",
    keyTakeaway: "Centralized policy coordination significantly outperforms decentralized agents in tightly coupled bimanual assembly."
  },
  {
    id: 27,
    authors: "Pablo Malvido Fresnillo; Saigopal Vasudevan; Wael M. Mohammed; Jose A. Perez Garcia; Jose L. Martinez Lastra",
    year: 2025,
    title: "A Dual-Arm Robotic System for Automated Multi-Branch Wire Harness Assembly in Automotive Industry",
    problem: "Manipulating highly flexible, non-rigid wire harnesses and inserting multi-pin connectors into automotive fixtures.",
    methodology: "Dual-arm coordination with 3D point-cloud tracking of flexible wires and tactile insertion verification.",
    application: "Automotive assembly, aerospace wiring, white goods manufacturing.",
    sensors: [
      "Photoneo 3D PhoXi Scanner",
      "Dual KUKA iiwa Manipulators",
      "Custom Wire-Clamping End-Effectors"
    ],
    algorithms: [
      "Non-Rigid Point Set Registration (CPD)",
      "Dual-Arm Regrasp & Stretch Sequence",
      "Force-Guided Pin Insertion Controller"
    ],
    results: [
      "Achieved 97.8% insertion success on 12-branch wire harnesses.",
      "Reduced manual wiring assembly labor by 70%.",
      "Cycle time per branch under 4.5 seconds."
    ],
    limitations: "Deformable state estimation fails under extreme wire knotting.",
    improvement: "Incorporate high-speed tactile skin on gripper fingers.",
    useForProject: "Demonstrates advanced bimanual manipulation on deformable workpieces using vision-guided tensioning.",
    keyTakeaway: "Dual arms can dynamically tension and manipulate deformable materials when guided by continuous 3D point cloud tracking."
  },
  {
    id: 28,
    authors: "Q. Bai; P. Li; W. Tian; J. Shen; B. Li",
    year: 2023,
    title: "Vision Guided Dynamic Synchronous Path Tracking Control of Dual Manipulator Cooperative System",
    problem: "Tracking dynamic moving targets synchronously with two arms while maintaining rigid geometric constraints.",
    methodology: "Dynamic visual servoing coupled with a consensus tracking control protocol for synchronized motion.",
    application: "Moving workpiece transfer, dynamic packaging, aerospace riveting.",
    sensors: [
      "High-Speed Eye-in-Hand Cameras (120 fps)",
      "Dual 6-DoF Industrial Robots",
      "Real-time Ethernet Controller"
    ],
    algorithms: [
      "Dynamic Synchronous Visual Tracking",
      "Consensus-Based Cooperative Control Law",
      "Predictive Kalman Filter Tracker"
    ],
    results: [
      "Path tracking error kept within ±0.45 mm at speeds up to 1.2 m/s.",
      "Zero constraint violation during abrupt target accelerations.",
      "Synchronous latency below 5 ms."
    ],
    limitations: "Requires high frame rate cameras and low-latency network hardware.",
    improvement: "Apply event-based neuromorphic vision sensors for ultra-low latency.",
    useForProject: "Applicable to synchronized pick-and-place trajectories between our two arms.",
    keyTakeaway: "Consensus-based cooperative visual control prevents internal mechanical stress during high-speed synchronous maneuvers."
  },
  {
    id: 29,
    authors: "Markku Suomalainen; Sylvain Calinon; Emmanuel Pignat; Ville Kyrki",
    year: 2019,
    title: "Improving Dual-Arm Assembly by Master-Slave Compliance",
    problem: "Excessive contact forces causing damage during tight-tolerance bimanual parts mating.",
    methodology: "Asymmetric master-slave compliance architecture where the leader arm guides trajectory and the follower arm adapts compliant forces.",
    application: "Mechanical assembly, gear mating, electronic device casing.",
    sensors: [
      "Wrist 6-Axis F/T Sensors",
      "Dual ABB YuMi Collaborative Arms",
      "Joint Position Encoders"
    ],
    algorithms: [
      "Master-Slave Compliance Model",
      "Dynamical Movement Primitives (DMP)",
      "Stochastic Force Optimization"
    ],
    results: [
      "Peak assembly contact forces reduced by 60%.",
      "Assembly success rate reached 99.3%.",
      "Successfully mated parts with 0.05 mm tolerance."
    ],
    limitations: "Asymmetric roles require predetermined assignment of leader vs follower.",
    improvement: "Develop dynamic role-switching based on contact state perception.",
    useForProject: "Foundational concept for our cooperative dual-arm control: Arm 1 as guide/holder, Arm 2 as compliant assembler.",
    keyTakeaway: "Assigning master-slave compliance roles prevents antagonistic force buildup between collaborative arms."
  },
  {
    id: 30,
    authors: "Weibang Bai; Ningshan Zhang; Baoru Huang; Ziwei Wang; Francesco Cursi; Ying-Yu Tsai; B. Xiao; Eric M. Yeatman",
    year: 2021,
    title: "Dual-Arm Coordinated Manipulation for Object Twisting with Human Intelligence",
    problem: "Executing complex twisting, unscrewing, and cap removal actions requiring coordinated bimanual torque application.",
    methodology: "Learning from Demonstration (LfD) capturing human bimanual coordination strategies mapped onto dual robotic manipulators.",
    application: "Bottle uncapping, valve operation, industrial disassembly.",
    sensors: [
      "Kinesthetic Demonstration Sensors",
      "Dual Universal Robots UR10 Manipulators",
      "Torque & Tactile Array Sensors"
    ],
    algorithms: [
      "Gaussian Mixture Models (GMM)",
      "Gaussian Mixture Regression (GMR)",
      "Coordinated Twisting Impedance Control"
    ],
    results: [
      "100% success rate across 50 container twisting trials.",
      "Smooth torque distribution without object slippage.",
      "Adaptable to varying container diameters."
    ],
    limitations: "Requires human demonstration for every new container category.",
    improvement: "Combine GMR with zero-shot vision-based geometry estimation.",
    useForProject: "Guides our bimanual object rotation, twisting, and multi-axis alignment routines.",
    keyTakeaway: "Statistical learning from human demonstration naturally encodes the complex impedance profiles needed for bimanual twisting."
  },
  {
    id: 31,
    authors: "Simone Pantanetti; Federico Emiliani; Daniele Costa; Giacomo Palmieri; Albin Bajrami",
    year: 2024,
    title: "From Single to Dual-Arm Collaborative Robotic Assembly: A Case Study at i-labs",
    problem: "Quantifying productivity, ergonomics, and economics when transitioning industrial cells from single-arm to dual-arm cobots.",
    methodology: "Industrial case study measuring cycle times, workstation footprint, and operator safety across single vs dual-arm assembly stations.",
    application: "Appliance assembly, electronic board manufacturing, Industry 5.0.",
    sensors: [
      "Safety Laser Scanners",
      "Dual Universal Robots UR5e Cobots",
      "Production Optical Counters"
    ],
    algorithms: [
      "Assembly Task Allocation Optimization",
      "ISO/TS 15066 Collaborative Safety Model",
      "Discrete Event Simulation (DES)"
    ],
    results: [
      "Overall assembly throughput increased by 52%.",
      "Workstation physical footprint reduced by 30%.",
      "Eliminated 100% of single-arm ergonomic hold-time bottlenecks."
    ],
    limitations: "Higher initial capital expenditure and programming complexity.",
    improvement: "Provide modular low-code programming interfaces for rapid redeployment.",
    useForProject: "Provides industrial validation justifying the superiority of dual-arm setups over single-arm fixtures.",
    keyTakeaway: "Dual-arm systems double workstation dexterity while reducing cycle times by eliminating fixed passive jigs."
  },
  {
    id: 32,
    authors: "Yulong Shi; Xiangxu Sun; Shengli Zhou; Wentong Xu; Haibo Zhou",
    year: 2026,
    title: "Deep Reinforcement Learning-Based Intelligent Control Algorithm for Dual-Arm Robots",
    problem: "Autonomous collision avoidance and dynamic payload distribution during high-speed bimanual manipulation.",
    methodology: "Twin Delayed DDPG (TD3) reinforcement learning with a self-collision avoidance penalty function.",
    application: "Automated logistics, heavy component handling, aerospace assembly.",
    sensors: [
      "Dual 3D LiDAR / Depth Cameras",
      "Dual 7-DoF Heavy Industrial Robots",
      "Joint Current & Torque Sensors"
    ],
    algorithms: [
      "Twin Delayed DDPG (TD3)",
      "Curriculum Learning Strategy",
      "Self-Collision Distance Sphere Model"
    ],
    results: [
      "Zero self-collisions across 10,000 simulated & 500 physical test episodes.",
      "Path length reduced by 22% compared to standard RRT*.",
      "Real-time inference execution under 5 ms."
    ],
    limitations: "Sim-to-real transfer requires fine-tuning on physical joint friction.",
    improvement: "Incorporate domain randomization across link inertia and joint friction.",
    useForProject: "Informs our safety collision avoidance and smooth trajectory planning between dual arms.",
    keyTakeaway: "TD3 with safety distance penalties enables high-speed dual-arm motion while guaranteeing collision-free operation."
  },
  {
    id: 33,
    authors: "J. Sun; P. Mao; Y. Wang; W. Guo",
    year: 2026,
    title: "Language-Guided Dual-Mode Policy for Dual-Arm Manipulation",
    problem: "Allowing non-expert factory operators to command complex bimanual tasks using intuitive natural language.",
    methodology: "Dual-mode policy switching between high-level language semantic reasoning and low-level reactive visual servoing.",
    application: "Flexible manufacturing, assistive robotics, reconfigurable cells.",
    sensors: [
      "Top-Down RGB-D Camera",
      "Microphone Array for Speech",
      "Dual 6-DoF Collaborative Manipulators"
    ],
    algorithms: [
      "Large Language Model (LLM) Task Decomposition",
      "CLIP Visual-Semantic Grounding",
      "Closed-Loop Reactive Visual Controller"
    ],
    results: [
      "Successfully parsed and executed 94.5% of 150 diverse language instructions.",
      "Average task switching delay under 0.8 seconds.",
      "Robust to ambiguous phrasing and spatial prepositions."
    ],
    limitations: "LLM latency requires local small-language-model (SLM) deployment.",
    improvement: "Deploy quantized on-device SLMs (e.g. Llama-3-8B quantized) on edge workstations.",
    useForProject: "Inspires our software user interface and modular task command dispatching architecture.",
    keyTakeaway: "Hierarchical decoupling of language reasoning from reactive visual servoing ensures both high-level flexibility and real-time safety."
  },
  {
    id: 34,
    authors: "Mel Vecerik; Oleg Sushkov; David Barker; Thomas Rothörl; Todd Hester; Jonathan Scholz",
    year: 2019,
    title: "A Practical Approach to Insertion with Variable Socket Position Using Deep Reinforcement Learning",
    problem: "Peg insertion into sockets that shift location dynamically or have loose mechanical tolerances.",
    methodology: "Deep Deterministic Policy Gradients from Demonstrations (DDPGfD) fusing wrist camera images and force sensors.",
    application: "Automotive assembly, electronics testing, cable connector insertion.",
    sensors: [
      "Wrist RGB Camera",
      "ATI Mini45 6-Axis F/T Sensor",
      "KUKA LBR iiwa Robot Arm"
    ],
    algorithms: [
      "DDPG with Demonstration Buffer (DDPGfD)",
      "Hindsight Experience Replay (HER)",
      "Asynchronous Policy Gradient Updates"
    ],
    results: [
      "Insertion success rate of 99.8% under ±15 mm socket displacement.",
      "Insertion accomplished in under 1.2 seconds.",
      "Required only 10 minutes of physical robot training data."
    ],
    limitations: "Single-arm focus; does not address bimanual cooperative holding.",
    improvement: "Extend policy to dual-arm bimanual socket holding + insertion.",
    useForProject: "Fundamental reference for robust peg-in-hole insertion under spatial uncertainty.",
    keyTakeaway: "Demonstration-guided reinforcement learning dramatically speeds up physical learning of tight-tolerance insertions."
  },
  {
    id: 35,
    authors: "Y. Chen; J. Yu; L. Shen; Z. Lin; Z. Liu",
    year: 2023,
    title: "Vision-Based High-Precision Assembly with Force Feedback",
    problem: "Sub-millimeter micro-part assembly where visual occlusion occurs as parts mate.",
    methodology: "Seamless hybrid control switching from visual servoing during approach to multi-axis force control upon contact.",
    application: "Semiconductor packaging, optical lens mounting, micro-mechanisms.",
    sensors: [
      "Telecentric Micro-Vision Camera",
      "High-Sensitivity 6-Axis F/T Sensor",
      "Precision Cartesian Stage Robot"
    ],
    algorithms: [
      "Sub-Pixel Edge Detection",
      "Contact State Transition Estimator",
      "Hybrid Position/Force Adaptive Controller"
    ],
    results: [
      "Assembly alignment precision reached ±0.015 mm (15 microns).",
      "Zero component damage across 500 micro-assembly trials.",
      "Smooth transition between vision and force control modes."
    ],
    limitations: "Telecentric lenses have extremely shallow depth of field.",
    improvement: "Integrate autofocus or multi-focus depth stacking algorithms.",
    useForProject: "Direct blueprint for our vision-to-contact transition logic in the assembly pipeline.",
    keyTakeaway: "Smoothly transitioning control authority from vision (far-field) to force (near-field) solves visual occlusion during assembly."
  },
  {
    id: 36,
    authors: "R. Zhang; J. Lv; J. Li; J. Bao; P. Zheng; T. Peng",
    year: 2022,
    title: "A Graph-Based Reinforcement Learning-Enabled Approach for Adaptive Human-Robot Collaborative Assembly Operations",
    problem: "Dynamically adapting robotic assembly sequences in response to human worker speed and unpredictable actions.",
    methodology: "Assembly knowledge graph coupled with Graph Neural Network (GNN) and RL for real-time collaborative task rescheduling.",
    application: "Human-Robot Collaboration (HRC), automotive final assembly, heavy machinery.",
    sensors: [
      "Overhead Depth Cameras (RGB-D)",
      "Wearable Motion Capture Tags",
      "Collaborative Robot Joint Sensors"
    ],
    algorithms: [
      "Assembly Sequence Knowledge Graph",
      "GNN-Based State Value Estimator",
      "Dynamic Task Allocation Q-Learning"
    ],
    results: [
      "Human idle waiting time reduced by 38%.",
      "Assembly efficiency increased by 26%.",
      "100% adherence to product assembly precedence constraints."
    ],
    limitations: "Complex graph setup for highly customized one-off products.",
    improvement: "Automate knowledge graph generation directly from CAD assembly files.",
    useForProject: "Supports our project's assembly sequencing and modular process flow.",
    keyTakeaway: "Knowledge graphs ensure that dynamic robotic rescheduling respects fundamental mechanical assembly precedence rules."
  },
  {
    id: 37,
    authors: "F. Qin; D. Xu; D. Zhang; Y. Li",
    year: 2019,
    title: "Robotic Skill Learning for Precision Assembly with Microscopic Vision and Force Feedback",
    problem: "Precise mating of micro-shafts and gears where visual features are on the micron scale.",
    methodology: "Microscopic vision system providing sub-pixel guidance combined with fuzzy force control for insertion.",
    application: "Watchmaking, micro-robotics, precision instrumentation.",
    sensors: [
      "Microscopic Zoom Lens Camera",
      "Micro Force/Torque Sensor (mN range)",
      "High-Precision 6-DoF Manipulator"
    ],
    algorithms: [
      "Sub-Pixel Corner Extraction",
      "Fuzzy Adaptive Force Impedance Controller",
      "Micro-Spiral Search Strategy"
    ],
    results: [
      "Successfully assembled 0.5 mm micro-shafts with 5 micron clearance.",
      "Assembly success rate of 98.4%.",
      "Contact forces regulated below 0.2 N."
    ],
    limitations: "Sensitive to environmental vibration and thermal expansion.",
    improvement: "Incorporate vibration isolation and active damping algorithms.",
    useForProject: "Reinforces the necessity of sub-pixel edge detection for precise vision-guided alignment.",
    keyTakeaway: "Fuzzy force adaptation effectively compensates for micro-scale uncertainties that cannot be resolved optically."
  },
  {
    id: 38,
    authors: "Aditya Kamireddypalli; João Moura; Russell Buchanan; Sethu Vijayakumar; Subramanian Ramamoorthy",
    year: 2025,
    title: "ContactFusion: Stochastic Poisson Surface Maps from Visual and Contact Sensing",
    problem: "Building accurate 3D surface reconstructions of untextured or shiny metallic objects that confound standard depth cameras.",
    methodology: "Fusing noisy visual depth estimates with precise touch contact points using stochastic Poisson surface reconstruction.",
    application: "Robotic inspection, precision machining, defect detection.",
    sensors: [
      "Intel RealSense D435i RGB-D Camera",
      "GelSight Tactile Sensor Array",
      "Franka Emika Panda Robot Arm"
    ],
    algorithms: [
      "Poisson Surface Reconstruction",
      "Gaussian Process Implicit Surfaces (GPIS)",
      "Active Touch Exploration Policy"
    ],
    results: [
      "Surface reconstruction error reduced by 67% over vision-only baselines.",
      "Accurate 3D geometry recovery on reflective aluminum workpieces.",
      "Real-time mesh generation at 10 Hz."
    ],
    limitations: "Tactile exploration adds time to initial workpiece scanning.",
    improvement: "Use active learning to guide the robot to touch only high-uncertainty regions.",
    useForProject: "Valuable for 3D modeling of metallic components in our dual-arm workspace.",
    keyTakeaway: "Fusing vision with sparse physical contact measurements overcomes optical limitations on reflective and transparent objects."
  },
  {
    id: 39,
    authors: "Mohamed Abbas; Jyotindra Narayan; Santosha K. Dwivedy",
    year: 2023,
    title: "A Systematic Review on Cooperative Dual-Arm Manipulators: Modeling, Planning, Control, and Vision Strategies",
    problem: "Comprehensive synthesis of mathematical kinematics, bimanual coordination strategies, and vision pipelines.",
    methodology: "Systematic literature survey analyzing 200+ top robotics publications covering closed kinematic chains and visual servoing.",
    application: "Academic research, industrial automation benchmarking, systems architecture.",
    sensors: [
      "Comparative Review across all Sensor Modalities (RGB, RGB-D, F/T, Tactile, Encoders)"
    ],
    algorithms: [
      "Dual-Arm Forward/Inverse Kinematics",
      "Bimanual Cooperative Task-Space Controllers",
      "Survey of 3D Machine Vision & Servoing Pipelines"
    ],
    results: [
      "Identified critical gaps in dual-arm compliance and calibration.",
      "Categorized dual-arm control into Master-Slave vs Symmetric Coupling.",
      "Established standard benchmark metrics for bimanual manipulation."
    ],
    limitations: "Qualitative review; does not present a single unified software framework.",
    improvement: "Implement open-source dual-arm ROS2 reference stack.",
    useForProject: "Serves as the primary theoretical framework structuring our entire literature review and design methodology.",
    keyTakeaway: "Dual-arm systems require tight synchronization across kinematics, closed-chain constraints, and visual feedback for stable assembly."
  },
  {
    id: 40,
    authors: "Christian Smith; Yiannis Karayiannidis; Lazaros Nalpantidis; Xavi Gratal; Peng Qi; Dimos V. Dimarogonas; Danica Kragic",
    year: 2012,
    title: "Dual Arm Manipulation — A Survey",
    problem: "Foundational survey covering classical dual-arm kinematics, dynamic modeling, and cooperative control paradigms.",
    methodology: "Exhaustive taxonomy of dual-arm robotics literature spanning kinematics, visual servoing, and grasp coordination.",
    application: "Robotics foundations, multi-manipulator systems, cooperative robotics.",
    sensors: [
      "Historical & Modern Sensor Overview (Stereo Vision, Force/Torque, Joint Encoders)"
    ],
    algorithms: [
      "Closed Kinematic Chain (CKC) Analysis",
      "Object-Centric Impedance Control",
      "Cooperative Task Space Frameworks"
    ],
    results: [
      "Defined canonical classifications for bimanual manipulation tasks.",
      "Highlighted superiority of dual-arm manipulation in eliminating mechanical jigs.",
      "Over 400 citations serving as the benchmark dual-arm reference."
    ],
    limitations: "Predates modern deep learning and neural vision-language-action policies.",
    improvement: "Supplement with 2020–2026 machine learning and RGB-D vision literature.",
    useForProject: "Fundamental baseline reference establishing terminology, kinematic chains, and coordination metrics.",
    keyTakeaway: "Dual-arm manipulation fundamentally expands workspace dexterity by transforming passive environments into active holding and mating fixtures."
  },
  {
    id: 41,
    authors: "Kun Song; Shentao Ma; Gaoming Chen; Ninglong Jin; Guangbao Zhao; Mingyu Ding; Zhenhua Xiong; Jia Pan",
    year: 2025,
    title: "CollaBot: Vision-Language Guided Simultaneous Collaborative Manipulation",
    problem: "Simultaneous multi-arm multi-modal coordination for collaborative transport and assembly guided by vision-language models.",
    methodology: "End-to-end vision-language framework producing synchronized dual-arm velocity commands from visual prompts.",
    application: "Next-generation smart factories, warehouse assembly, cobot workstations.",
    sensors: [
      "Multi-View 3D RGB-D Cameras",
      "Dual 6-DoF Collaborative Arms",
      "End-Effector Smart Grippers"
    ],
    algorithms: [
      "CollaBot Vision-Language Transformer",
      "Synchronous Multi-Arm Action Decoder",
      "Real-Time Trajectory Smoothing"
    ],
    results: [
      "93.2% success rate across 100 complex multi-step collaborative tasks.",
      "Zero latency desynchronization between left and right arms.",
      "Natural language commanding of intricate bimanual sequences."
    ],
    limitations: "High compute hardware needed for transformer inference.",
    improvement: "Model compression and quantization for edge workstation deployment.",
    useForProject: "Guides our high-level vision pipeline and coordinated trajectory sequencing.",
    keyTakeaway: "Vision-language transformers provide high-level semantic reasoning that seamlessly drives synchronized multi-arm motor primitives."
  },
  {
    id: 42,
    authors: "Davide Ortenzi; Rajkumar Muthusamy; Alessandro Freddi; Andrea Monteriù; Ville Kyrki",
    year: 2018,
    title: "Dual-arm cooperative manipulation under joint limit constraints",
    problem: "Preventing joint limit saturation and kinematic singularities during continuous dual-arm manipulation.",
    methodology: "Null-space projection optimization algorithm that continuously pushes joints away from mechanical limits while executing tasks.",
    application: "Heavy manipulation, automotive subassembly, constrained workcells.",
    sensors: [
      "Joint Position Optical Encoders",
      "Dual 7-DoF KUKA LBR iiwa Arms",
      "Overhead 3D Camera"
    ],
    algorithms: [
      "Null-Space Projection Optimization",
      "Joint Limit Avoidance Gradient Function",
      "Closed-Chain Dual-Arm Kinematic Solver"
    ],
    results: [
      "100% elimination of joint limit saturation during complex trajectories.",
      "Available workspace dexterity increased by 34%.",
      "Seamless real-time execution at 1 kHz control cycle."
    ],
    limitations: "Requires redundant DoF (7-DoF or higher per arm) for effective null-space projection.",
    improvement: "Incorporate waist rotation axis to provide artificial redundancy for 6-DoF arms.",
    useForProject: "Directly inspires our 13-DoF kinematic design (6-DoF Left + 6-DoF Right + 1-DoF Waist rotation) to avoid joint limits.",
    keyTakeaway: "Kinematic redundancy and null-space optimization ensure dual arms operate smoothly without hitting mechanical joint limits."
  },
  {
    id: 43,
    authors: "Dongsheng Ge; Huan Zhao; Dianxi Li; Dongchen Han; Xiangfei Li; Jiexin Zhang; Han Ding",
    year: 2025,
    title: "A dual-arm robotic cooperative framework for multiple peg-in-hole assembly of large objects",
    problem: "Simultaneous insertion of multiple pegs into corresponding holes on large, heavy mechanical structures.",
    methodology: "Dual-arm cooperative posture adjustment with decoupled multi-axis compliance control.",
    application: "Heavy machinery, aircraft fuselage assembly, electric vehicle battery pack mating.",
    sensors: [
      "Dual 6-Axis F/T Sensors at End-Effectors",
      "High-Resolution Structured Light 3D Scanner",
      "Dual Industrial Heavy-Duty Manipulators"
    ],
    algorithms: [
      "Multi-Point Contact State Identification",
      "Decoupled Compliance Matrix Controller",
      "Global 3D Point-Cloud Coordinate Alignment"
    ],
    results: [
      "Achieved simultaneous 4-peg insertion with 0.04 mm clearance.",
      "Assembly forces regulated below safety thresholds across all contact points.",
      "Cycle time reduced by 55% over single-arm methods."
    ],
    limitations: "High sensor calibration overhead across multiple contact axes.",
    improvement: "Implement auto-calibrating compliance matrices via machine learning.",
    useForProject: "Directly relates to our dual-arm cooperative assembly and multi-point mechanical mating objectives.",
    keyTakeaway: "Decoupled compliance control allows dual arms to compensate for simultaneous multi-point contact forces without mechanical binding."
  },
  {
    id: 44,
    authors: "Yanjiang Huang; Yanglong Zheng; Nianfeng Wang; Jun Ota; Xianmin Zhang",
    year: 2020,
    title: "Peg-in-hole assembly based on master-slave coordination for a compliant dual-arm robot",
    problem: "Tolerating structural compliance and deflection in low-cost collaborative robots during precision insertion.",
    methodology: "Master-slave coordination strategy combining visual pose estimation with force-sensorless joint deflection compensation.",
    application: "Consumer electronics assembly, lightweight collaborative robotics.",
    sensors: [
      "Eye-in-Hand Camera on Master Arm",
      "Dual Compliant Collaborative Arms",
      "Motor Encoders and Deflection Models"
    ],
    algorithms: [
      "Joint Deflection Compensation Model",
      "Master-Slave Kinematic Coupling",
      "Visual-Based Hole Pose Tracking"
    ],
    results: [
      "Insertion success rate of 98.7% on compliant cobots.",
      "Compensated up to 3.5 mm of structural deflection.",
      "Average assembly time of 3.2 seconds."
    ],
    limitations: "Deflection model parameters change as joint temperatures rise.",
    improvement: "Include real-time thermal compensation in the deflection model.",
    useForProject: "Critical for our myBuddy robotic platform to compensate for arm flex during physical insertion tasks.",
    keyTakeaway: "Software-based deflection compensation enables lightweight, compliant collaborative arms to perform high-precision assembly."
  },
  {
    id: 45,
    authors: "Xianmin Zhang; Yanglong Zheng; Jun Ota; Yanjiang Huang",
    year: 2017,
    title: "Peg-in-Hole Assembly Based on Two-phase Scheme and F/T Sensor for Dual-arm Robot",
    problem: "Eliminating jamming and wedging during tight-clearance dual-arm peg-in-hole assembly.",
    methodology: "Two-phase assembly scheme: Phase 1 uses visual guidance for coarse alignment; Phase 2 uses force/torque control for fine insertion.",
    application: "Automated manufacturing, electronics assembly, mechanical subassemblies.",
    sensors: [
      "Monocular Vision Camera",
      "6-Axis Wrist Force/Torque Sensor",
      "Dual 7-DoF Collaborative Manipulators"
    ],
    algorithms: [
      "Coarse Visual Alignment Algorithm",
      "Force-Torque Jamming Detection",
      "Spiral Compliant Search & Insertion"
    ],
    results: [
      "100% insertion success across 200 consecutive trials.",
      "Prevented wedging forces from exceeding 5 N.",
      "Insertion clearance tolerance of 0.1 mm."
    ],
    limitations: "Visual phase requires good illumination contrast on the hole rim.",
    improvement: "Add ring LED illumination around the camera lens.",
    useForProject: "Serves as a primary design blueprint for our two-phase vision-to-assembly execution sequence.",
    keyTakeaway: "A strict two-phase division (vision for approach, force/compliance for insertion) provides 100% reliability against mechanical jamming."
  },
  {
    id: 46,
    authors: "Matteo Parigi Polverini; Andrea Maria Zanchettin; Paolo Rocco",
    year: 2019,
    title: "A constraint-based programming approach for robotic assembly skills implementation",
    problem: "Complex, non-intuitive programming required to define multi-stage robotic assembly skills.",
    methodology: "Constraint-based task specification framework (iTaSC) representing assembly operations as sets of geometric equality and inequality constraints.",
    application: "Industrial robotics, rapid assembly cell reconfiguration, modular programming.",
    sensors: [
      "Wrist F/T Sensor",
      "Vision 3D Sensor",
      "Industrial Robot Manipulator"
    ],
    algorithms: [
      "Constraint-Based Task Specification (iTaSC)",
      "Quadratic Programming (QP) Solver",
      "Hybrid Force/Velocity Constraint Allocation"
    ],
    results: [
      "Reduced skill programming time by 75%.",
      "Modular reuse of assembly skills across 6 different mechanical parts.",
      "Deterministic 1 kHz constraint execution."
    ],
    limitations: "Requires mathematical formulation of geometric constraints.",
    improvement: "Develop graphical UI translating CAD assembly constraints into iTaSC specifications.",
    useForProject: "Informs our modular software skill architecture (e.g. GraspSkill, AlignSkill, InsertSkill).",
    keyTakeaway: "Constraint-based programming enables modular, reusable assembly skills that adapt automatically to varying workpiece geometries."
  },
  {
    id: 47,
    authors: "Matteo Colombo; Luca Beretta; Andrea Maria Zanchettin; Paolo Rocco",
    year: 2026,
    title: "Robotic Manipulation of Objects Through Dual-Arm Handover Planning",
    problem: "Planning optimal bimanual handover poses and grasp transitions for objects whose final assembly pose is unreachable by a single arm.",
    methodology: "Graph-based handover planner finding optimal intermediate grasp configurations and collision-free transfer trajectories.",
    application: "Assembly in constrained spaces, machine tending, automated packaging.",
    sensors: [
      "RGB-D Workspace Camera",
      "Dual 6-DoF Collaborative Manipulators",
      "Parallel Electric Grippers"
    ],
    algorithms: [
      "Grasp Reachability Graph Generator",
      "Bimanual Handover Optimization",
      "Dual-Arm Trajectory Timetable Synchronization"
    ],
    results: [
      "Expanded effective reachable workspace by 84%.",
      "Handover duration reduced to 1.9 seconds.",
      "Zero drop incidents across 300 test cycles."
    ],
    limitations: "Assumes rigid, non-slip workpiece grasp during handover transfer.",
    improvement: "Incorporate slip-detection tactile sensors into gripper fingers.",
    useForProject: "Directly solves spatial reorientation when an object must be handed from one arm to the other before assembly.",
    keyTakeaway: "Dual-arm handover planning dramatically extends effective reachability without requiring bulky linear rail tracks."
  },
  {
    id: 48,
    authors: "Zhengwei Wang; Yahui Gan; Xianzhong Dai",
    year: 2021,
    title: "A novel task-oriented framework for dual-arm robotic assembly task",
    problem: "High complexity in synchronizing task scheduling, visual perception, and motion control in dual-arm assembly cells.",
    methodology: "Hierarchical task-oriented framework decoupling high-level sequence planning, mid-level trajectory generation, and low-level visual feedback.",
    application: "Industrial dual-arm assembly cells, manufacturing testbeds.",
    sensors: [
      "Overhead RGB-D Camera",
      "Dual 6-DoF Industrial Robots",
      "Pneumatic & Electric Tooling"
    ],
    algorithms: [
      "Hierarchical State Machine (HSM)",
      "Task-Oriented Coordination Planner",
      "Visual Feedback Error Compensator"
    ],
    results: [
      "Complete assembly cycle executed in 8.4 seconds.",
      "Modular framework validated across 4 distinct assembly benchmarks.",
      "System integration time reduced by 50%."
    ],
    limitations: "State machine requires manual transition rule definitions.",
    improvement: "Integrate automated Behavior Trees (BT) for dynamic fault recovery.",
    useForProject: "Provides the software architecture structure for our dual-arm control state machine and GUI integration.",
    keyTakeaway: "Hierarchical decoupling of task logic, path planning, and visual feedback guarantees deterministic, maintainable dual-arm execution."
  },
  {
    id: 49,
    authors: "Ching-Chang Wong; Chi-Yi Tsai; Yu-Cheng Lai; Shang-Wen Wong",
    year: 2024,
    title: "Manipulability-Aware Task-Oriented Grasp Planning and Motion Control with Application in a Seven-DoF Redundant Dual-Arm Robot",
    problem: "Executing high-force assembly tasks while avoiding arm configurations with poor mechanical advantage (low manipulability).",
    methodology: "Manipulability ellipsoid optimization embedded into grasp planning and dual-arm trajectory generation.",
    application: "Heavy parts assembly, tool handling, redundant dual-arm robotics.",
    sensors: [
      "Intel RealSense RGB-D Camera",
      "Dual 7-DoF Redundant Robotic Arms",
      "Multi-Axis Force Sensors"
    ],
    algorithms: [
      "Yoshikawa Manipulability Measure Optimization",
      "Task-Oriented Grasp Quality Metric",
      "Redundant Kinematics Velocity Controller"
    ],
    results: [
      "Manipulability index improved by 41% during assembly operations.",
      "Joint torque demands decreased by 28%.",
      "Assembly execution smoothness improved significantly."
    ],
    limitations: "Higher computational cost for 7-DoF Jacobian pseudoinverse evaluations.",
    improvement: "Use analytical inverse kinematics solvers for real-time performance.",
    useForProject: "Ensures our dual arms maintain high dexterity and low joint strain throughout pick-and-place and insertion.",
    keyTakeaway: "Optimizing arm manipulability ensures the robot has maximum dexterity and mechanical advantage exactly when mating forces occur."
  },
  {
    id: 50,
    authors: "Hao Chen; Juncheng Li; Weiwei Wan; Zhifeng Huang; Kensuke Harada",
    year: 2020,
    title: "Integrating Combined Task and Motion Planning with Compliant Control",
    problem: "Bridging discrete high-level task planning with continuous low-level compliant physical interaction.",
    methodology: "Integrated Task and Motion Planning (TAMP) framework combined with impedance-based compliant controllers.",
    application: "Complex mechanical assembly, unstructured logistics, intelligent manufacturing.",
    sensors: [
      "3D Depth Sensor (Photoneo PhoXi)",
      "Dual Universal Robots UR3 Arms",
      "Wrist F/T Sensors"
    ],
    algorithms: [
      "Task and Motion Planning (TAMP)",
      "Compliant Contact Impedance Controller",
      "Constraint Satisfaction Optimization"
    ],
    results: [
      "Successfully solved 100% of multi-step assembly planning queries.",
      "Seamless execution from high-level goal to physical insertion.",
      "Assembly tolerance of 0.05 mm achieved reliably."
    ],
    limitations: "TAMP search time can scale exponentially with large numbers of objects.",
    improvement: "Use neural heuristic estimators to prune infeasible TAMP search branches.",
    useForProject: "Comprehensive reference uniting high-level AI planning with low-level vision-guided compliant control.",
    keyTakeaway: "Tightly integrating task planning with compliant physical control is the definitive paradigm for autonomous robotic assembly."
  }
];

if (typeof window !== 'undefined') {
  window.literaturePapers = literaturePapers;
}
