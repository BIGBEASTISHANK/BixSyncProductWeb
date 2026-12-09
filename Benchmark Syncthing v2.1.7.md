# BixSync vs Syncthing: Technical Benchmark

# 1. Test Environment

## 1.1 System Configuration

The benchmark was performed using two Linux systems. Arch Linux acted as the sender, while Fedora Linux running inside VirtualBox acted as the receiver.

| Component | Configuration |
|---|---|
| Sender Operating System | Arch Linux |
| Receiver Operating System | Fedora Linux |
| Virtualization | Oracle VirtualBox |
| Sender Network Interface | `wlp128s20f3` |
| Sender IP Address | `192.168.1.10` |
| Receiver IP Address | `192.168.1.2` |
| VirtualBox Network Mode | Bridged Adapter |
| Network Connection | 5 GHz Wi-Fi |
| Synchronization Direction | Arch Linux → Fedora Linux |

## 1.2 Network Configuration

The sender was connected through a 5 GHz Wi-Fi network using the IEEE 802.11ac standard (Wi-Fi 5).

| Network Property | Observed Value |
|---|---:|
| SSID | BBI Fi |
| Frequency | 5180 MHz |
| Wi-Fi Standard | 802.11ac |
| Signal Strength | -62 dBm |
| Receive PHY Rate | 585.0 Mbit/s |
| Transmit PHY Rate | 526.6 Mbit/s |

### Network Latency Test

A ping test was performed between the systems.

| Metric | Result |
|---|---:|
| Packets Sent | 9 |
| Packets Received | 9 |
| Packet Loss | 0% |
| Minimum Latency | 0.284 ms |
| Average Latency | 0.532 ms |
| Maximum Latency | 0.730 ms |

The connection showed no packet loss during this short test.

*Note: The reported Wi-Fi PHY rates represent the wireless link's signaling rate, not the actual file-transfer throughput.*

## 1.3 Benchmark Workload

Both BixSync and Syncthing were tested using the same workload structure.

| Parameter | Value |
|---|---:|
| Number of Files | 10 |
| Size Per File | 500 MiB |
| Total Data Size | 5,000 MiB |
| Total Data Size in GiB | Approximately 4.88 GiB |
| File Generation Method | Python `os.urandom` |
| Integrity Verification | SHA-256 |
| Transfer Direction | One-way |
| Sender | Arch Linux |
| Receiver | Fedora Linux VM |

The workload consisted of ten randomly generated files, each with a size of 500 MiB.

The receiver monitored incoming files until they reached the expected size and remained stable. Afterward, SHA-256 hashes were calculated and compared against the original files.

Both applications successfully transferred all ten files, with all SHA-256 checks passing.

## 1.4 Measurement Methodology

The benchmark measured end-to-end completion time.

The measurement included:

1. Random file generation.
2. Synchronization and file discovery.
3. File transfer.
4. Receiver-side file writing.
5. File-size stability detection.
6. SHA-256 verification.
7. HTTP result reporting.

Therefore, the reported throughput represents effective benchmark throughput rather than isolated network throughput.

---

# 2. Benchmark Calculations

## 2.1 Total Workload Calculation

Each application transferred ten files, with each file having a size of 500 MiB.

\[
\text{Total Data} =
\text{Number of Files} \times \text{File Size}
\]

\[
= 10 \times 500
\]

\[
= 5000\ \text{MiB}
\]

Converting MiB to GiB:

\[
\text{Total Data in GiB} =
\frac{5000}{1024}
\]

\[
= 4.8828\ \text{GiB}
\]

Therefore, the total benchmark workload was approximately **4.88 GiB**.

## 2.2 BixSync Calculations

### 2.2.1 Individual File Transfer Times

| File | Size | Time (seconds) |
|---:|---:|---:|
| 1 | 500 MiB | 3.451 |
| 2 | 500 MiB | 3.412 |
| 3 | 500 MiB | 4.579 |
| 4 | 500 MiB | 2.820 |
| 5 | 500 MiB | 3.235 |
| 6 | 500 MiB | 3.149 |
| 7 | 500 MiB | 4.151 |
| 8 | 500 MiB | 3.582 |
| 9 | 500 MiB | 3.329 |
| 10 | 500 MiB | 3.604 |

### 2.2.2 Total Elapsed Time

The total elapsed time is the sum of the ten measured file times.

\[
T_{\text{BixSync}} =
\sum_{i=1}^{10} T_i
\]

\[
= 3.451 + 3.412 + 4.579 + 2.820 + 3.235
\]

\[
+ 3.149 + 4.151 + 3.582 + 3.329 + 3.604
\]

\[
\boxed{T_{\text{BixSync}} = 35.312\ \text{seconds}}
\]

### 2.2.3 Average Time Per File

\[
T_{\text{average}} =
\frac{\text{Total Elapsed Time}}{\text{Number of Files}}
\]

\[
= \frac{35.312}{10}
\]

\[
\boxed{T_{\text{average}} = 3.5312\ \text{seconds}}
\]

### 2.2.4 Aggregate Effective Throughput

\[
\text{Throughput} =
\frac{\text{Total Data}}{\text{Total Elapsed Time}}
\]

\[
= \frac{5000\ \text{MiB}}{35.312\ \text{seconds}}
\]

\[
\boxed{\text{BixSync Throughput} = 141.59\ \text{MiB/s}}
\]

Converting to Mbit/s:

\[
141.59 \times 8 = 1132.72\ \text{Mbit/s}
\]

This is the calculated effective workload rate, not a direct measurement of the Wi-Fi link's physical capacity.

### 2.2.5 BixSync Resource Usage

| Metric | Arch Sender | Fedora Receiver |
|---|---:|---:|
| Average System CPU Usage | 6.20% | 3.57% |
| Maximum System CPU Sample | 19.0% | 9.9% |
| Average RAM Usage | 60.48% | 37.55% |
| Peak RAM Usage | 61.5% | 38.3% |
| Process RSS | 2.97–3.11 MiB | 2.73–2.84 MiB |

## 2.3 Syncthing Calculations

### 2.3.1 Individual File Transfer Times

| File | Size | Time (seconds) |
|---:|---:|---:|
| 1 | 500 MiB | 15.021 |
| 2 | 500 MiB | 13.727 |
| 3 | 500 MiB | 15.099 |
| 4 | 500 MiB | 14.327 |
| 5 | 500 MiB | 14.456 |
| 6 | 500 MiB | 15.463 |
| 7 | 500 MiB | 14.737 |
| 8 | 500 MiB | 14.807 |
| 9 | 500 MiB | 14.680 |
| 10 | 500 MiB | 14.637 |

### 2.3.2 Total Elapsed Time

\[
T_{\text{Syncthing}} =
\sum_{i=1}^{10} T_i
\]

\[
= 15.021 + 13.727 + 15.099 + 14.327 + 14.456
\]

\[
+ 15.463 + 14.737 + 14.807 + 14.680 + 14.637
\]

\[
\boxed{T_{\text{Syncthing}} = 146.954\ \text{seconds}}
\]

### 2.3.3 Average Time Per File

\[
T_{\text{average}} =
\frac{146.954}{10}
\]

\[
\boxed{T_{\text{average}} = 14.6954\ \text{seconds}}
\]

### 2.3.4 Aggregate Effective Throughput

\[
\text{Throughput} =
\frac{5000\ \text{MiB}}{146.954\ \text{seconds}}
\]

\[
\boxed{\text{Syncthing Throughput} = 34.03\ \text{MiB/s}}
\]

Converting to Mbit/s:

\[
34.03 \times 8 = 272.24\ \text{Mbit/s}
\]

### 2.3.5 Syncthing Resource Usage

| Metric | Arch Sender | Fedora Receiver |
|---|---:|---:|
| Average System CPU Usage | 2.32% | 3.68% |
| Maximum System CPU Sample | 19.6% | 8.7% |
| RAM Sample Range | 58.49–62.9% | 44.2–51.9% |
| Process RSS | 33.62–35.81 MiB | 30.72–30.78 MiB |

---

# 3. BixSync vs Syncthing Comparison

## 3.1 Performance Comparison

| Metric | BixSync | Syncthing |
|---|---:|---:|
| Total Files | 10 | 10 |
| Total Data | 5,000 MiB | 5,000 MiB |
| Total Elapsed Time | 35.312 s | 146.954 s |
| Average Time Per File | 3.5312 s | 14.6954 s |
| Aggregate Throughput | 141.59 MiB/s | 34.03 MiB/s |
| SHA-256 Verification | 10/10 passed | 10/10 passed |

## 3.2 Throughput Improvement Calculation

To calculate how many times faster BixSync was:

\[
\text{Throughput Ratio} =
\frac{\text{BixSync Throughput}}
{\text{Syncthing Throughput}}
\]

\[
= \frac{141.59}{34.03}
\]

\[
\boxed{\text{Throughput Ratio} \approx 4.16\times}
\]

BixSync achieved approximately **4.16 times the aggregate effective throughput** of Syncthing in this benchmark.

## 3.3 Completion-Time Comparison

\[
\text{Time Ratio} =
\frac{\text{Syncthing Time}}
{\text{BixSync Time}}
\]

\[
= \frac{146.954}{35.312}
\]

\[
\boxed{\text{Time Ratio} \approx 4.16\times}
\]

BixSync completed the measured workload in approximately one-quarter of Syncthing's time.

## 3.4 Memory Usage Comparison

| System | BixSync RSS | Syncthing RSS |
|---|---:|---:|
| Arch Sender | 2.97–3.11 MiB | 33.62–35.81 MiB |
| Fedora Receiver | 2.73–2.84 MiB | 30.72–30.78 MiB |

Syncthing's observed process RSS was approximately eleven times higher than BixSync's on both systems.

## 3.5 Data Integrity Comparison

| Metric | BixSync | Syncthing |
|---|---:|---:|
| Files Transferred | 10 | 10 |
| SHA-256 Checks Passed | 10 | 10 |
| SHA-256 Checks Failed | 0 | 0 |

Both applications successfully transferred all files without detected content corruption.

## 3.6 CPU Usage Comparison

| System | BixSync Average CPU | Syncthing Average CPU |
|---|---:|---:|
| Arch Sender | 6.20% | 2.32% |
| Fedora Receiver | 3.57% | 3.68% |

The available CPU measurements are not sufficient to establish a clear CPU-efficiency winner. Process CPU measurements were reported as 0.0% in both logs, and the sampling methods were not fully equivalent.

---

# 4. Results and Discussion

BixSync demonstrated higher aggregate effective throughput and a substantially smaller observed process RSS footprint in this large-file workload.

However, the results should be interpreted within the limitations of the test:

- The measured time includes file generation, receiver-side stability detection, hashing, and reporting.
- The receiver runs in a VirtualBox VM.
- The network uses Wi-Fi, where conditions can vary.
- Some disk and network counters were unreliable.
- CPU sampling was not sufficiently consistent.
- Only one benchmark run per application is represented.

The benchmark does not yet compare small-file workloads, incremental synchronization, bidirectional synchronization, conflict handling, or recovery after network interruptions.

# 5. Conclusion

For this specific Arch-to-Fedora VirtualBox benchmark, BixSync completed the 5,000 MiB workload in **35.312 seconds**, compared with **146.954 seconds** for Syncthing.

BixSync achieved approximately **4.16× higher aggregate effective throughput** and showed an observed process RSS footprint approximately **11× smaller** on both sender and receiver.

Both applications passed all SHA-256 integrity checks.

Further repeated tests with more reliable resource monitoring and additional workload types are necessary before generalizing these results.