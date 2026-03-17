const projects = {
  title: "Projects",
  projects: [
    {
      title: "GODSEYE",
      github: "https://github.com/Dhatchayani2006",
      subtitle: "Real-Time Defect Detection System",
      techStack: ["Python", "YOLO", "PyTorch", "Flask", "FastAPI", "Reactjs"],
      description: [
        "Engineered five custom object detection architectures inspired by YOLO for high-speed industrial defect detection.",
        "Designed a core architecture from scratch, optimizing feature extraction and inference latency for real-time deployment.",
        "Implemented advanced data augmentation and training pipelines to improve robustness under varied lighting and noise conditions.",
        "Developed a terminal-based inference interface enabling seamless real-time interaction and defect visualization.",
        "Achieved high detection accuracy while maintaining low inference time suitable for manufacturing environments."
      ]
    },
    {
      title: "MICROMORPH AI",
      link: "https://micromorph.vercel.app/",
      github: "https://github.com/Dhatchayani2006",
      subtitle: "Embedded Marine Microorganism Detection System",
      techStack: ["Python", "Deep Learning", "Raspberry Pi", "Ensemble Modeling"],
      description: [
        "Built an embedded AI system on Raspberry Pi integrating an ensemble of five deep learning models for microorganism detection.",
        "Optimized models for edge deployment under real-world underwater imaging constraints.",
        "Designed automated microbial classification and counting pipeline for accurate contamination analysis.",
        "Implemented water quality report generation with detailed microbial composition insights.",
        "Delivered a cost-effective and scalable solution for environmental monitoring and aquatic research."
      ]
    },
    {
      title: "AI-Powered HIPAA-Compliant Call Analysis System",
      github: "https://github.com/Dhatchayani2006",
      subtitle: "Healthcare Support Call Monitoring Platform",
      techStack: ["Hugging Face Whisper", "Python", "NLP", "Fine-tuning"],
      description: [
        "Developed a speech-to-text analysis system using Hugging Face Whisper for healthcare support call monitoring.",
        "Fine-tuned the model to improve transcription accuracy in domain-specific medical conversations.",
        "Designed compliance verification modules to detect sensitive information and ensure HIPAA adherence.",
        "Built secure processing workflows prioritizing data privacy and regulatory requirements.",
        "Enhanced call auditing efficiency by automating compliance checks and reducing manual review efforts."
      ]
    }
  ]
};

export default projects;