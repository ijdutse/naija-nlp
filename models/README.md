# Pretrained Models (`models/`)

← [Back to Hub Front Page](../README.md)

Registry of **7 pretrained language models, neural machine translation checkpoints, speech recognition models, and word embeddings** evaluated or introduced for Nigerian languages in [`models.json`](./models.json).

---

## Registered Models (`7` Entries)

| ID | Model | Architecture | Nigerian Languages | Primary Tasks | Checkpoint / Repo |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `model-001` | **AfriBERTa (Large / Base)** | RoBERTa-style Transformer pretrained from scratch on 11 African languages | Hausa, Igbo, Yorùbá, Nigerian Pidgin | NER, Text Classification, Representation Learning | [Hugging Face](https://huggingface.co/castorini/afriberta_large) |
| `model-002` | **xlm-roberta-large-masakhaner** | XLM-RoBERTa Large fine-tuned on MasakhaNER | Hausa, Igbo, Yorùbá, Nigerian Pidgin | Named Entity Recognition (NER) | [Hugging Face](https://huggingface.co/Davlan/xlm-roberta-large-masakhaner) |
| `model-003` | **NLLB-200** | Sparsely Gated MoE / Dense Transformer MT | Hausa, Igbo, Yorùbá | Neural Machine Translation | [GitHub](https://github.com/facebookresearch/fairseq/tree/nllb) |
| `model-004` | **M2M-100** | Many-to-Many Multilingual Seq2Seq Transformer | Hausa, Igbo, Yorùbá | Neural Machine Translation | [GitHub](https://github.com/pytorch/fairseq/tree/master/examples/m2m_100) |
| `model-005` | **YorubaTwi-Embedding** | Static & Contextual Word Embeddings | Yorùbá (+ Twi) | Word Embeddings, Downstream Transfer | [GitHub](https://github.com/ajesujoba/YorubaTwi-Embedding) |
| `model-006` | **OkwuGbé Igbo ASR** | End-to-End Neural Speech Recognition | Igbo (+ Fon) | Automatic Speech Recognition (ASR) | [GitHub](https://github.com/chrisemezue/IgboASR) |
| `model-007` | **Yorùbá Attentive Seq2Seq Diacritic Restorer** | Attention-based Character/Syllable Seq2Seq | Yorùbá | Diacritic & Tone Restoration | [GitHub](https://github.com/Niger-Volta-LTI/yoruba-adr) |

---

## Related Directories
- Executable software & NLP frameworks: [`../tools/README.md`](../tools/README.md)
- Evaluation benchmarks: [`../benchmarks/README.md`](../benchmarks/README.md)
