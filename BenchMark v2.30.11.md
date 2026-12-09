# BixSync – Performance Benchmark Report

## 1. Benchmark Environment

- **Sender:** Arch Linux
- **Receiver:** Fedora Linux (running inside VirtualBox)
- **Synchronization Method:** LAN peer-to-peer synchronization
- **Number of Test Files:** 10
- **Size per File:** 500 MiB
- **Total Data Synchronized:** 5,000 MiB (approximately 4.88 GiB)

### Network Configuration

- **Network Mode:** VirtualBox Bridged Adapter
- **Host Network Interface:** 5 GHz Wi-Fi (802.11ac)
- **Wi-Fi Channel Width:** 80 MHz
- **Negotiated Wi-Fi Link Rate:** 526.6 Mbps transmit / 585 Mbps receive
- **Virtual Network Adapter:** Bridged Ethernet interface (1000 Mbps)

## 2. Hardware Resource Usage

### Arch Linux – Sender

During file generation and synchronization:

| Metric | Average / Observed |
|---|---:|
| System CPU Usage (Average) | 6.20% |
| System CPU Usage (Peak) | 19.00% |
| System RAM Usage (Average) | 60.48% |
| System RAM Usage (Peak) | 61.50% |
| BixSync Process RAM (RSS) | 2.97–3.11 MiB |

### Fedora Linux – Receiver

During file reception:

| Metric | Average / Observed |
|---|---:|
| System CPU Usage (Average) | 3.57% |
| System CPU Usage (Peak) | 9.90% |
| System RAM Usage (Average) | 37.55% |
| System RAM Usage (Peak) | 38.30% |
| BixSync Process RAM (RSS) | 2.73–2.84 MiB |

**Observation:** BixSync maintained a small resident memory footprint on both systems during the benchmark. System CPU utilization also remained relatively low.

## 3. File Integrity Test

Ten files, each measuring 500 MiB, were synchronized from Arch Linux to Fedora Linux.

### SHA-256 Verification

- All 10 files were checked using SHA-256.
- The sender and receiver hashes matched for every file.
- No hash mismatches were reported.

**Result: PASS**

Matching SHA-256 hashes confirm that all tested files arrived intact, with no detected data corruption.

## 4. Repeated Synchronization Benchmark

Ten consecutive file synchronization tests were performed to evaluate BixSync's performance and consistency.

### Individual Test Results

| Test | File Size | Time | Throughput |
|---:|---:|---:|---:|
| 1 | 500 MiB | 3.451 s | 144.87 MiB/s |
| 2 | 500 MiB | 3.412 s | 146.56 MiB/s |
| 3 | 500 MiB | 4.579 s | 109.20 MiB/s |
| 4 | 500 MiB | 2.820 s | 177.33 MiB/s |
| 5 | 500 MiB | 3.235 s | 154.55 MiB/s |
| 6 | 500 MiB | 3.149 s | 158.76 MiB/s |
| 7 | 500 MiB | 4.151 s | 120.46 MiB/s |
| 8 | 500 MiB | 3.582 s | 139.58 MiB/s |
| 9 | 500 MiB | 3.329 s | 150.17 MiB/s |
| 10 | 500 MiB | 3.604 s | 138.74 MiB/s |

### Statistical Summary

| Metric | Result |
|---|---:|
| Total Tests | 10 |
| Successful Tests | 10 |
| Success Rate | 100% |
| Average Time | 3.531 seconds |
| Median Time | 3.432 seconds |
| Fastest Time | 2.820 seconds |
| Slowest Time | 4.579 seconds |
| Time Range | 1.759 seconds |
| Average Effective Throughput | 141.59 MiB/s |

**Result: PASS**

All ten synchronization tests completed successfully. The average reported time was approximately 3.53 seconds per 500 MiB file.

## 5. Synchronization Consistency

The benchmark showed consistent performance across all ten tests.

| Group | Average Synchronization Time |
|---|---:|
| Tests 1–5 | 3.499 seconds |
| Tests 6–10 | 3.563 seconds |

The average time for the second half of the benchmark was only slightly higher than the first half.

No progressive slowdown was observed across the ten tests.

**Observation:** Unlike the earlier benchmark, where synchronization times increased significantly after several consecutive tests, this benchmark maintained relatively stable performance throughout the test sequence.

## 6. Overall Benchmark Summary

| Category | Benchmark Result |
|---|---|
| Sender | Arch Linux |
| Receiver | Fedora Linux (VirtualBox) |
| Files Transferred | 10 |
| File Size | 500 MiB each |
| Total Data Transferred | 5,000 MiB |
| Sender Average System CPU | 6.20% |
| Receiver Average System CPU | 3.57% |
| Sender BixSync RSS | 2.97–3.11 MiB |
| Receiver BixSync RSS | 2.73–2.84 MiB |
| File Integrity | PASS |
| SHA-256 Verification | All 10 Matched |
| Average Reported Time | 3.531 seconds |
| Average Effective Throughput | 141.59 MiB/s |
| Repeated Test Success Rate | 100% |
| Progressive Slowdown | Not Observed |

## 7. Conclusion

BixSync successfully synchronized ten consecutive 500 MiB files between Arch Linux and Fedora Linux running inside VirtualBox.

The benchmark results demonstrate:

- **Consistent synchronization performance:** All ten tests completed with an average reported time of approximately 3.53 seconds.
- **Good transfer throughput:** The effective throughput calculated from the total data size and total reported time was approximately 141.59 MiB/s.
- **Low memory consumption:** BixSync maintained an RSS footprint of approximately 3 MiB on both systems.
- **Relatively low CPU utilization:** Average system CPU usage was approximately 6.20% on Arch Linux and 3.57% on Fedora Linux during the measured operations.
- **Data integrity:** All ten SHA-256 comparisons matched, confirming that no data corruption was detected.
- **Consistent repeated performance:** Synchronization times remained relatively stable throughout all ten tests, without the progressive slowdown observed in the earlier benchmark.

Overall, BixSync demonstrated successful file synchronization, low resident memory usage, and consistent performance in the tested Arch Linux-to-Fedora Linux environment.

*Benchmark note: Throughput values are calculated from the reported benchmark times. They should be interpreted as observed benchmark throughput, rather than independently measured raw network bandwidth. The timing boundaries should be verified before treating these values as pure network transfer speed.*