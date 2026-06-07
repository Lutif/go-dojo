import _conc_01_goroutines from './conc_01_goroutines'
import _conc_02_waitgroup from './conc_02_waitgroup'
import _conc_26_closure_trap from './conc_26_closure_trap'
import _conc_03_channels_basic from './conc_03_channels_basic'
import _conc_04_buffered_channels from './conc_04_buffered_channels'
import _conc_05_channel_direction from './conc_05_channel_direction'
import _conc_06_range_channel from './conc_06_range_channel'
import _conc_27_done_channel from './conc_27_done_channel'
import _conc_28_generator from './conc_28_generator'
import _conc_07_select_basic from './conc_07_select_basic'
import _conc_08_select_default from './conc_08_select_default'
import _conc_09_select_timeout from './conc_09_select_timeout'
import _conc_29_ticker from './conc_29_ticker'
import _conc_30_data_race from './conc_30_data_race'
import _conc_10_mutex from './conc_10_mutex'
import _conc_11_rwmutex from './conc_11_rwmutex'
import _conc_13_atomic from './conc_13_atomic'
import _conc_12_once from './conc_12_once'
import _conc_14_context_basic from './conc_14_context_basic'
import _conc_15_context_cancel from './conc_15_context_cancel'
import _conc_16_context_timeout from './conc_16_context_timeout'
import _conc_17_context_values from './conc_17_context_values'
import _conc_18_worker_pool from './conc_18_worker_pool'
import _conc_19_fan_out from './conc_19_fan_out'
import _conc_20_fan_in from './conc_20_fan_in'
import _conc_21_pipeline from './conc_21_pipeline'
import _conc_22_semaphore from './conc_22_semaphore'
import _conc_23_rate_limiter from './conc_23_rate_limiter'
import _conc_24_errgroup from './conc_24_errgroup'
import _conc_25_graceful_shutdown from './conc_25_graceful_shutdown'

export const exercises = [
  // Goroutines
  _conc_01_goroutines,
  _conc_02_waitgroup,
  _conc_26_closure_trap,
  // Channels
  _conc_03_channels_basic,
  _conc_04_buffered_channels,
  _conc_05_channel_direction,
  _conc_06_range_channel,
  _conc_27_done_channel,
  _conc_28_generator,
  // Select
  _conc_07_select_basic,
  _conc_08_select_default,
  _conc_09_select_timeout,
  _conc_29_ticker,
  // Sync Primitives
  _conc_30_data_race,
  _conc_10_mutex,
  _conc_11_rwmutex,
  _conc_13_atomic,
  _conc_12_once,
  // Context
  _conc_14_context_basic,
  _conc_15_context_cancel,
  _conc_16_context_timeout,
  _conc_17_context_values,
  // Patterns
  _conc_18_worker_pool,
  _conc_19_fan_out,
  _conc_20_fan_in,
  _conc_21_pipeline,
  _conc_22_semaphore,
  _conc_23_rate_limiter,
  _conc_24_errgroup,
  _conc_25_graceful_shutdown,
]
