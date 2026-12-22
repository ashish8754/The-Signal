/* ============================================
   THE SIGNAL — Auto-Generated Content
   Updated: 2026-12-22T13:40:27.269Z
   Stories: 22 | Clusters: 3 | Papers: 6 | Repos: 7
   ============================================ */

const NEWSLETTER_DATA = {

    interests: [
        { id: 'llms', label: 'Large Language Models', color: '#d4a03d' },
        { id: 'agents', label: 'AI Agents & Autonomy', color: '#c9862e' },
        { id: 'vision', label: 'Computer Vision', color: '#e8b84a' },
        { id: 'multimodal', label: 'Multimodal AI', color: '#b87333' },
        { id: 'robotics', label: 'Robotics & Embodiment', color: '#a855f7' },
        { id: 'research', label: 'Research & Papers', color: '#60a5fa' },
        { id: 'opensource', label: 'Open Source', color: '#4ade80' },
        { id: 'infra', label: 'AI Infrastructure', color: '#fb923c' },
        { id: 'quantum', label: 'Quantum Computing', color: '#a855f7' },
        { id: 'biotech', label: 'Biotech & Longevity', color: '#4ade80' },
        { id: 'space', label: 'Space Tech', color: '#60a5fa' },
        { id: 'energy', label: 'Energy & Climate', color: '#fb923c' },
        { id: 'hardware', label: 'AI Hardware', color: '#f472b6' },
        { id: 'security', label: 'AI Safety & Security', color: '#ef4444' },
        { id: 'devtools', label: 'Developer Tools', color: '#38bdf8' }
    ],

    featured: {
    "id": "rss-o2abei6t",
    "topic": "LLMs & Generative AI",
    "topicId": "llms",
    "title": "Introducing EmbeddingGemma for Biomedicine",
    "excerpt": "Build private, multimodal search and classification across text, images, and single-cell data with EmbeddingGemma for biomedicine.",
    "source": "Google Blog",
    "time": "4d ago",
    "readTime": "5 min read",
    "relevance": 83,
    "url": "https://blog.google/innovation-and-ai/technology/health/embeddinggemma-biomed/"
},

    topics: [
    {
        "id": "topic-llms",
        "name": "Large Language Models",
        "icon": "◎",
        "color": "#d4a03d",
        "stories": [
            {
                "id": "rss-o2abei6t",
                "title": "Introducing EmbeddingGemma for Biomedicine",
                "source": "Google Blog",
                "time": "4d ago",
                "relevance": 83
            },
            {
                "id": "rss-gbzfwrz3",
                "title": "70 of our most helpful tips and prompts of 2026",
                "source": "Google Blog",
                "time": "21h ago",
                "relevance": 82
            },
            {
                "id": "rss-uh3mnnn6",
                "title": "The next generation of game development",
                "source": "OpenAI",
                "time": "1d ago",
                "relevance": 80
            },
            {
                "id": "rss-25uiavdk",
                "title": "Introducing OpenAI Voyager",
                "source": "OpenAI",
                "time": "23h ago",
                "relevance": 80
            },
            {
                "id": "rss-4ioyf3i9",
                "title": "GPT-Ada helps physicists make progress on decades-old problems",
                "source": "OpenAI",
                "time": "1d ago",
                "relevance": 80
            }
        ]
    },
    {
        "id": "topic-research",
        "name": "Research & Breakthroughs",
        "icon": "◎",
        "color": "#60a5fa",
        "stories": [
            {
                "id": "rss-39qcmi0k",
                "title": "Best AI Agent Frameworks in 2026: LangGraph, OpenAI Agents SDK, Pydantic AI, Mastra",
                "source": "MarkTechPost",
                "time": "1d ago",
                "relevance": 77
            },
            {
                "id": "rss-hnoy0zpb",
                "title": "Prime Intellect Releases INTELLECT-4, a 284B Open-Weight Agent Model",
                "source": "MarkTechPost",
                "time": "1d ago",
                "relevance": 76
            },
            {
                "id": "rss-rxqikmxu",
                "title": "Mixture of Experts Explained: Why a 1.1T Model Only Uses 55B Parameters",
                "source": "MarkTechPost",
                "time": "2d ago",
                "relevance": 70
            }
        ]
    },
    {
        "id": "topic-agents",
        "name": "AI Agents & Autonomy",
        "icon": "◉",
        "color": "#c9862e",
        "stories": [
            {
                "id": "rss-jkg8yfj4",
                "title": "Enterprise AI's real risk isn't autonomous agents. It's the complexity between them.",
                "source": "VentureBeat",
                "time": "Aug 27",
                "relevance": 69
            },
            {
                "id": "rss-nq74tmin",
                "title": "Orchestration is the new challenge for CX in the age of AI agents",
                "source": "VentureBeat",
                "time": "Aug 26",
                "relevance": 69
            }
        ]
    }
],

    papers: [
    {
        "id": "arxiv-898y4lus",
        "title": "Atlas: Persistent Spatial Memory for Map-Grounded World Generation",
        "authors": "Alexander Pondaven, Jenny Seidenschwarz, Sirish Srinivasan,…",
        "journal": "arXiv preprint",
        "abstract": "Recent developments in video world modeling allow for interactive exploration of generated environments. However, those models struggle to maintain a consistent memory of the world: when returning to a previously explored area, they generate a different world from the one observed before. Retrieving past frames only…",
        "badge": "Vision",
        "url": "http://arxiv.org/abs/2612.35528v1"
    },
    {
        "id": "arxiv-gjlavhvh",
        "title": "StrideKV: Accelerating Batched Long-Context Decoding via Periodic Reuse of Retrieved KV Cache",
        "authors": "Bin Xiao, Yuanhao Guo, Li Yuan, Yonghong Tian, Weihao Yu",
        "journal": "arXiv preprint",
        "abstract": "Query-aware KV cache retrieval enables long-context inference by keeping the full KV cache in CPU memory and maintaining a small GPU-resident working set per query, yet repeated selection and loading can dominate decoding time--up to 77.1% of the critical path at 60K context. We study how often retrieval is needed in…",
        "badge": "NLP",
        "url": "http://arxiv.org/abs/2612.35527v1"
    },
    {
        "id": "arxiv-miv5ngyo",
        "title": "TRACER: Temporal Response-Aware Calibration for Error Reduction in Quantized Causal World Models",
        "authors": "Yufeng Yuan, Shuaiting Li, Jiahao Wang, Jingye Chen, Qiuyu…",
        "journal": "arXiv preprint",
        "abstract": "Causal world models enable interactive video generation under camera and action control, yet their Diffusion Transformer (DiT) backbones incur prohibitive memory footprints and strict latency bottlenecks. While weight-activation quantization effectively alleviates both costs in bi-directional video diffusion models,…",
        "badge": "Vision",
        "url": "http://arxiv.org/abs/2612.35525v1"
    },
    {
        "id": "arxiv-qamq0657",
        "title": "Omni-Agent: Harnessing Agents for Any Modality",
        "authors": "Hao Fei, Mingyang Hao, Tianjie Ju, Bobo Li, Shengqiong Wu",
        "journal": "arXiv preprint",
        "abstract": "The data that people and instruments produce extend far beyond text, images, audio and video: medical volumes, physiological and seismic signals, radar, 3D scans, and their combinations. Native omni-modal models ingest only 15 of the 126 modalities in the atlas we compile, and coding agents open almost any file yet…",
        "badge": "Vision",
        "url": "http://arxiv.org/abs/2612.35524v1"
    },
    {
        "id": "arxiv-0n8ckysq",
        "title": "States Before Pixels: Large-scale Text-to-Video Generation in Representation Space",
        "authors": "Tianxing Wu, Yuanzheng Ci, Kaixin Ding, Xin Tao, Pengfei…",
        "journal": "arXiv preprint",
        "abstract": "Video representations learned by vision foundation models encode scene semantics and dynamics as spatiotemporal world states beyond pixel appearance. While representation autoencoders have shown promise for image generation, representation-space video generation remains largely underexplored, with the higher…",
        "badge": "Vision",
        "url": "http://arxiv.org/abs/2612.35523v1"
    },
    {
        "id": "arxiv-iz1lo3xm",
        "title": "OmegaLoop: Towards Scalable Deep Looping in Language Models",
        "authors": "Jingbo Zhou, Huan Ma, Xinjiang Lu, Yihao Lv, Zhenghai Chen,…",
        "journal": "arXiv preprint",
        "abstract": "Looped Transformers increase the effective depth of large language models (LLMs) without adding parameters. Although prior work has shown promising results, loop depth (i.e., the number of iterations) has not yet proven to be a reliable and efficient scaling axis for LLMs. Controlled studies show that gains from…",
        "badge": "ML",
        "url": "http://arxiv.org/abs/2612.35519v1"
    }
],

    repos: [
    {
        "id": "gh-7kn2lusr",
        "name": "NousResearch/hermes-agent",
        "desc": "The agent that grows with you",
        "stars": "275.4k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/NousResearch/hermes-agent"
    },
    {
        "id": "gh-5jvai7r2",
        "name": "Significant-Gravitas/AutoGPT",
        "desc": "AutoGPT gives you a team of AI experts for research, content, sales, and operations. Use the managed platform or…",
        "stars": "188.7k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/Significant-Gravitas/AutoGPT"
    },
    {
        "id": "gh-xktqgkf5",
        "name": "langgenius/dify",
        "desc": "Build Agentic workflows, RAG pipelines, with rich AI model and tool support on one collaborative workspace. Deploy on…",
        "stars": "163.5k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/langgenius/dify"
    },
    {
        "id": "gh-btbzro2f",
        "name": "huggingface/transformers",
        "desc": "🤗 Transformers: the model-definition framework for state-of-the-art machine learning models in text, vision, audio,…",
        "stars": "170.1k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/huggingface/transformers"
    },
    {
        "id": "gh-2k6hh2r3",
        "name": "pytorch/pytorch",
        "desc": "Tensors and Dynamic neural networks in Python with strong GPU acceleration",
        "stars": "106.3k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/pytorch/pytorch"
    },
    {
        "id": "gh-emcn0bb2",
        "name": "AUTOMATIC1111/stable-diffusion-webui",
        "desc": "Stable Diffusion web UI",
        "stars": "165.5k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/AUTOMATIC1111/stable-diffusion-webui"
    },
    {
        "id": "gh-vh5haklz",
        "name": "Comfy-Org/ComfyUI",
        "desc": "The most powerful and modular diffusion model GUI, api and backend with a graph/nodes interface. The fastest local…",
        "stars": "152.5k",
        "lang": "Python",
        "langColor": "#3572A5",
        "url": "https://github.com/Comfy-Org/ComfyUI"
    }
],

    nextgen: [
    {
        "id": "n1",
        "title": "Quantum Error Correction Milestone Achieved",
        "desc": "Recent breakthroughs in logical qubit stability bring fault-tolerant quantum computing closer to reality.",
        "tag": "Quantum",
        "tagClass": "quantum",
        "source": "Nature"
    },
    {
        "id": "n2",
        "title": "AlphaFold Updates Expand Drug Discovery Pipeline",
        "desc": "New protein interaction predictions are accelerating pharmaceutical research timelines.",
        "tag": "Biotech",
        "tagClass": "biotech",
        "source": "DeepMind"
    },
    {
        "id": "n3",
        "title": "Commercial Space Stations Planned for 2027",
        "desc": "Multiple companies are racing to deploy orbital habitats for research and tourism.",
        "tag": "Space",
        "tagClass": "space",
        "source": "SpaceNews"
    },
    {
        "id": "n4",
        "title": "Solid-State Battery Production Lines Go Live",
        "desc": "Manufacturing scale-up begins for next-generation batteries with 2x energy density.",
        "tag": "Energy",
        "tagClass": "energy",
        "source": "Reuters"
    },
    {
        "id": "n5",
        "title": "Self-Healing Materials Enter Pilot Testing",
        "desc": "New polymers that autonomously repair cracks could revolutionize construction and aerospace.",
        "tag": "Materials",
        "tagClass": "materials",
        "source": "MIT News"
    }
]
};
