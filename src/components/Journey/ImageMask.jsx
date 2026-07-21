// const ImageMask = ({ id, children }) => {
//   return (
//     <>
//       <svg
//         width="0"
//         height="0"
//         style={{
//           position: "absolute",
//         }}
//       >
//         <defs>

//           <clipPath
//             id={id}
//             clipPathUnits="objectBoundingBox"
//           >

//             <path
//               d="
//               M0 0
//               H1
//               V0.58
//               C1 .88 .88 1 .62 1
//               H0
//               Z
//               "
//             />

//           </clipPath>

//         </defs>
//       </svg>

//       {children}
//     </>
//   );
// };

// export default ImageMask;
// const ImageMask = ({ children }) => {
//   return children;
// };

// export default ImageMask;