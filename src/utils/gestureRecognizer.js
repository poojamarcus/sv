/**
 * Helper to calculate 3D Euclidean distance between two MediaPipe hand landmarks.
 */
function getDistance(p1, p2) {
  if (!p1 || !p2) return 0;
  return Math.sqrt(
    Math.pow(p1.x - p2.x, 2) +
    Math.pow(p1.y - p2.y, 2) +
    Math.pow(p1.z - p2.z, 2)
  );
}

/**
 * Recognizes rules-based hand gestures using 21 MediaPipe hand landmarks.
 * 
 * Predefined Hand Gestures:
 * 1. Thumb Up (👍) -> Start Machine
 * 2. Open Palm (✋) -> Stop Machine
 * 3. Victory Sign (✌) -> Need Assistance
 * 4. Closed Fist (👊) -> Emergency Stop
 * 5. Index Finger Up (☝) -> Material Required
 * 
 * @param {Array} landmarks - 21 hand landmarks from MediaPipe results.
 * @returns {Object} { gesture: string, confidence: number }
 */
export function recognizeGesture(landmarks) {
  if (!landmarks || landmarks.length < 21) {
    return { gesture: 'No Hand Detected', confidence: 0 };
  }

  // Calculate finger extensions using distance to wrist (landmark 0).
  // If the tip is further from the wrist than the PIP joint, the finger is extended.
  const indexExtended = getDistance(landmarks[8], landmarks[0]) > getDistance(landmarks[6], landmarks[0]);
  const middleExtended = getDistance(landmarks[12], landmarks[0]) > getDistance(landmarks[10], landmarks[0]);
  const ringExtended = getDistance(landmarks[16], landmarks[0]) > getDistance(landmarks[14], landmarks[0]);
  const pinkyExtended = getDistance(landmarks[20], landmarks[0]) > getDistance(landmarks[18], landmarks[0]);

  // Thumb status logic:
  // In a Closed Fist (tucked thumb), the thumb tip (4) is close to the index MCP (5).
  // In an Open Palm or Thumb Up, it's far.
  const thumbTipToFingerBase = getDistance(landmarks[4], landmarks[5]);
  const thumbExtended = thumbTipToFingerBase > 0.08; // threshold based on normalized coordinate sizing

  // Scores for each gesture type
  let scores = {
    'Start Machine': 0,      // 👍 Thumb Up
    'Stop Machine': 0,       // ✋ Open Palm
    'Need Assistance': 0,    // ✌ Victory
    'Emergency Stop': 0,     // 👊 Closed Fist
    'Material Required': 0   // ☝ Index Finger Up
  };

  // Case 1: Start Machine (Thumb Up)
  // - Other four fingers must be folded.
  // - Thumb must be pointing upwards (y of tip 4 is less than y of joint 3, and tip y is less than MCP 5).
  if (!indexExtended) scores['Start Machine'] += 1.5;
  if (!middleExtended) scores['Start Machine'] += 1.5;
  if (!ringExtended) scores['Start Machine'] += 1.5;
  if (!pinkyExtended) scores['Start Machine'] += 1.5;
  const thumbIsUp = landmarks[4].y < landmarks[3].y && landmarks[4].y < landmarks[5].y;
  if (thumbIsUp) scores['Start Machine'] += 4;
  
  // Normalize score between 0 and 100
  // Max possible score: 1.5 * 4 + 4 = 10

  // Case 2: Stop Machine (Open Palm)
  // - All fingers extended.
  if (indexExtended) scores['Stop Machine'] += 2;
  if (middleExtended) scores['Stop Machine'] += 2;
  if (ringExtended) scores['Stop Machine'] += 2;
  if (pinkyExtended) scores['Stop Machine'] += 2;
  if (thumbExtended) scores['Stop Machine'] += 2;

  // Case 3: Need Assistance (Victory Sign)
  // - Index and Middle extended.
  // - Ring and Pinky folded.
  // - Thumb not extended or folded.
  if (indexExtended) scores['Need Assistance'] += 2;
  if (middleExtended) scores['Need Assistance'] += 2;
  if (!ringExtended) scores['Need Assistance'] += 2;
  if (!pinkyExtended) scores['Need Assistance'] += 2;
  if (!thumbExtended) scores['Need Assistance'] += 2;

  // Case 4: Emergency Stop (Closed Fist)
  // - All fingers folded.
  if (!indexExtended) scores['Emergency Stop'] += 2;
  if (!middleExtended) scores['Emergency Stop'] += 2;
  if (!ringExtended) scores['Emergency Stop'] += 2;
  if (!pinkyExtended) scores['Emergency Stop'] += 2;
  if (!thumbExtended) scores['Emergency Stop'] += 2;

  // Case 5: Material Required (Index Finger Up)
  // - Index extended.
  // - Middle, Ring, Pinky folded.
  if (indexExtended) scores['Material Required'] += 2;
  if (!middleExtended) scores['Material Required'] += 2;
  if (!ringExtended) scores['Material Required'] += 2;
  if (!pinkyExtended) scores['Material Required'] += 2;
  if (!thumbExtended) scores['Material Required'] += 2;

  // Find the highest-scoring gesture
  let bestGesture = 'Waiting...';
  let bestScore = 0;

  for (const [gesture, score] of Object.entries(scores)) {
    if (score > bestScore) {
      bestScore = score;
      bestGesture = gesture;
    }
  }

  // Convert raw score to confidence percentage (with standard max of 10)
  // Max score for any gesture is 10.
  const confidence = Math.min(Math.round((bestScore / 10) * 100), 100);

  // Set activation threshold (80% confidence needed to trigger a detected command)
  if (confidence >= 80) {
    return { gesture: bestGesture, confidence };
  }

  return { gesture: 'Waiting...', confidence: 0 };
}
