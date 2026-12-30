import { PROBLEMS_BIT_101_115 } from './problems_bit_101_115'
import { PROBLEMS_BIT_MANIPULATION_ADVANCED_926_940 } from './problems_bit_manipulation_advanced_926_940'
import { combinatoricsProblems476To490 } from './problems_combinatorics_476_490'

const all = [...PROBLEMS_BIT_101_115, ...PROBLEMS_BIT_MANIPULATION_ADVANCED_926_940, ...combinatoricsProblems476To490]
console.log(`Total problems: ${all.length}`)
console.log(`With solution: ${all.filter(p => p.solution).length}`)
console.log(`With testCode: ${all.filter(p => p.testCode).length}`)
